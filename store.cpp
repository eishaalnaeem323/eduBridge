// EduBridge - MySQL persistence adapter. Existing route interface unchanged.
#include "store.hpp"
#include <mysql.h>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <memory>
#include <sstream>
#include <stdexcept>
#include <vector>
#include <algorithm>

namespace {
const std::vector<std::string> tables = {"assignments", "attendance", "audit_logs", "auth_sessions", "content_reports", "courses", "disputes", "enrollments", "files", "live_sessions", "milestones", "notifications", "parent_links", "posts", "progress_reports", "proposals", "session_files", "session_messages", "suggestions", "tokens", "transactions", "tutoring_requests", "users"};
const char* env(const char* name, const char* fallback) {
    const char* value = std::getenv(name);
    return value ? value : fallback;
}
using Connection = std::unique_ptr<MYSQL, decltype(&mysql_close)>;
using Result = std::unique_ptr<MYSQL_RES, decltype(&mysql_free_result)>;
Connection connectDb() {
    Connection db(mysql_init(nullptr), mysql_close);
    if (!db) throw std::runtime_error("Cannot initialize MySQL client.");
    const char* password = std::getenv("EB_DB_PASSWORD");
    if (!password || !*password) throw std::runtime_error("Set EB_DB_PASSWORD before starting EduBridge.");
    unsigned port = static_cast<unsigned>(std::stoul(env("EB_DB_PORT", "3306")));
    if (!mysql_real_connect(db.get(), env("EB_DB_HOST", "127.0.0.1"),
        env("EB_DB_USER", "edubridge_app"), password, env("EB_DB_NAME", "edubridge"), port, nullptr, 0))
        throw std::runtime_error(std::string("MySQL connection failed: ") + mysql_error(db.get()));
    if (mysql_set_character_set(db.get(), "utf8mb4")) throw std::runtime_error(mysql_error(db.get()));
    return db;
}
void query(MYSQL* db, const std::string& sql) {
    if (mysql_real_query(db, sql.data(), static_cast<unsigned long>(sql.size())))
        throw std::runtime_error(mysql_error(db));
}
Result select(MYSQL* db, const std::string& sql) {
    query(db, sql);
    Result rows(mysql_store_result(db), mysql_free_result);
    if (!rows) throw std::runtime_error(mysql_error(db));
    return rows;
}
// Hex encodes values to avoid SQL injection and preserve UTF-8, quotes and newlines.
std::string literal(const std::string& text) {
    static const char* digits = "0123456789ABCDEF";
    std::string hex;
    hex.reserve(text.size()*2);
    for (unsigned char ch : text) { hex += digits[ch >> 4]; hex += digits[ch & 15]; }
    return "CONVERT(X'" + hex + "' USING utf8mb4)";
}
}

Store::Store(fs::path dataDir) : dataDir_(std::move(dataDir)), file_(dataDir_ / "edubridge.json") {}

void Store::open() {
    fs::create_directories(dataDir_);
    fs::create_directories(uploadsDir());
    auto connection = connectDb();
    MYSQL* sql = connection.get();
    auto metadata = select(sql, "SELECT payload FROM store_metadata WHERE id='counters'");
    MYSQL_ROW meta = mysql_fetch_row(metadata.get());
    db_ = json::object();
    if (meta) {
        db_["counters"] = json::parse(meta[0]);
        metadata.reset();
        for (const auto& name : tables) {
            db_[name] = json::array();
            auto rows = select(sql, "SELECT payload FROM `" + name + "` ORDER BY row_order");
            while (MYSQL_ROW row = mysql_fetch_row(rows.get())) db_[name].push_back(json::parse(row[0]));
        }
        persisted_ = db_;
        dirty_ = false;
        std::cout << "[store] Loaded records from MySQL.\n";
        return;
    }
    metadata.reset();
    // Never replace an uninitialized database that already contains records.
    for (const auto& name : tables) {
        auto rows = select(sql, "SELECT id FROM `" + name + "` LIMIT 1");
        if (mysql_fetch_row(rows.get())) throw std::runtime_error("MySQL contains records but no initialization marker. Use an empty schema or restore metadata.");
    }
    // Import existing JSON if present; otherwise use the original seed data.
    if (fs::exists(file_)) {
        std::ifstream in(file_, std::ios::binary);
        if (!in) throw std::runtime_error("Cannot read existing JSON database.");
        in >> db_;
        if (!db_.is_object() || !db_.contains("users") || !db_["users"].is_array() || !db_.contains("counters") || !db_["counters"].is_object())
            throw std::runtime_error("Existing JSON database has an invalid structure; not importing.");
        std::cout << "[store] Importing existing JSON data into MySQL (original file retained).\n";
    } else {
        seed();
        std::cout << "[store] Seeding MySQL with sample data.\n";
    }
    for (const auto& name : tables) if (!db_.contains(name)) db_[name] = json::array();
    persisted_ = json::object();
    save();
    std::cout << "[store] MySQL database initialized.\n";
}

void Store::save() {
    try {
        auto connection = connectDb();
        MYSQL* sql = connection.get();
        // The original backend uses a single server process and a mutex.
        // Save only changed collections, in one SQL transaction.
        for (auto it = db_.begin(); it != db_.end(); ++it) {
            if (it.key() != "counters" && std::find(tables.begin(), tables.end(), it.key()) == tables.end())
                throw std::runtime_error("Unknown store table: " + it.key());
        }
        json snapshot = db_;
        query(sql, "START TRANSACTION");
        try {
            for (const auto& name : tables) {
                if (!db_.contains(name)) continue;
                const auto& records = db_.at(name);
                if (!records.is_array()) throw std::runtime_error("Invalid store table: " + name);
                if (persisted_.contains(name) && persisted_.at(name) == records) continue;
                query(sql, "DELETE FROM `" + name + "`");
                unsigned long long order = 0;
                for (const auto& record : records) {
                    query(sql, "INSERT INTO `" + name + "` (id,row_order,payload) VALUES (" +
                        literal(record.at("id").get<std::string>()) + "," + std::to_string(order++) + "," + literal(record.dump()) + ")");
                }
            }
            query(sql, "INSERT INTO store_metadata (id,payload) VALUES ('counters'," + literal(db_.at("counters").dump()) +
                ") ON DUPLICATE KEY UPDATE payload=" + literal(db_.at("counters").dump()));
            query(sql, "COMMIT");
        } catch (...) {
            mysql_rollback(sql);
            throw;
        }
        persisted_ = std::move(snapshot);
        dirty_ = false;
    } catch (...) {
        db_ = persisted_;
        dirty_ = false;
        throw;
    }
}

json& Store::table(const std::string& name) {
    if (!db_.contains(name) || !db_[name].is_array()) db_[name] = json::array();
    return db_[name];
}

json* Store::find(const std::string& tableName, const std::string& id) {
    return findBy(tableName, "id", id);
}

json* Store::findBy(const std::string& tableName, const std::string& field, const json& value) {
    for (auto& record : table(tableName)) {
        if (record.contains(field) && record[field] == value) return &record;
    }
    return nullptr;
}

json& Store::insert(const std::string& tableName, json record) {
    json& t = table(tableName);
    t.push_back(std::move(record));
    touch();
    return t.back();
}

int Store::removeBy(const std::string& tableName, const std::string& field, const json& value) {
    json& t = table(tableName);
    int removed = 0;
    for (auto it = t.begin(); it != t.end();) {
        if (it->contains(field) && (*it)[field] == value) {
            it = t.erase(it);
            ++removed;
        } else {
            ++it;
        }
    }
    if (removed) touch();
    return removed;
}

std::string Store::nextId(const std::string& prefix, int start, int width) {
    json& counters = db_["counters"];
    if (!counters.is_object()) counters = json::object();
    int next = counters.contains(prefix) ? counters[prefix].get<int>() + 1 : start;
    counters[prefix] = next;
    touch();
    std::ostringstream id;
    id << prefix;
    std::string number = std::to_string(next);
    for (int i = static_cast<int>(number.size()); i < width; ++i) id << '0';
    id << number;
    return id.str();
}
