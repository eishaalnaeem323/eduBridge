// EduBridge Backend - data store
//
// Application records are kept in memory and persisted to MySQL.
// Each "table" is a JSON array (users, courses, assignments, ...).
// Every record has a unique string "id".
//
// The store is protected by a single mutex: every API request locks it,
// so request handlers never see half-updated data.
#pragma once

#include <filesystem>
#include <mutex>
#include <string>

#include "json.hpp"

using json = nlohmann::json;
namespace fs = std::filesystem;

class Store {
public:
    explicit Store(fs::path dataDir);

    // Load data from disk, or create and seed a new database.
    void open();

    // Persist all records in a MySQL transaction.
    void save();

    // Mark that something changed; the request wrapper saves afterwards.
    void touch() { dirty_ = true; }
    bool isDirty() const { return dirty_; }
    void clearDirty() { dirty_ = false; }

    // Access a table (created automatically if missing).
    json& table(const std::string& name);

    // Find a record by id or by a field value. Returns nullptr if not found.
    json* find(const std::string& tableName, const std::string& id);
    json* findBy(const std::string& tableName, const std::string& field, const json& value);

    // Insert a record (id must already be set) and return a reference to it.
    json& insert(const std::string& tableName, json record);

    // Remove records matching a predicate field/value. Returns number removed.
    int removeBy(const std::string& tableName, const std::string& field, const json& value);

    // Generate the next id with a prefix, e.g. nextId("A-", 100) -> "A-105".
    std::string nextId(const std::string& prefix, int start = 1, int width = 3);

    const fs::path& dataDir() const { return dataDir_; }
    fs::path uploadsDir() const { return dataDir_ / "uploads"; }

    std::recursive_mutex& mutex() { return mutex_; }

private:
    void seed();  // implemented in seed.cpp

    fs::path dataDir_;
    fs::path file_;
    json db_;
    json persisted_;
    bool dirty_ = false;
    std::recursive_mutex mutex_;
};
