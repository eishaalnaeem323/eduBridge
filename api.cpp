// EduBridge Backend - REST API framework implementation
#include "api.hpp"

#include <fstream>
#include <iostream>

#include "util.hpp"

namespace {
const char* SESSION_COOKIE = "eb_session";
const long long HOUR_MS = 60LL * 60 * 1000;
} // namespace

// =====================================================
// Ctx helpers
// =====================================================
std::string Ctx::param(const std::string& key) const {
    auto it = req.path_params.find(key);
    return it == req.path_params.end() ? "" : it->second;
}

std::string Ctx::query(const std::string& key, const std::string& fallback) const {
    return req.has_param(key) ? req.get_param_value(key) : fallback;
}

std::string Ctx::str(const std::string& key, bool required, std::size_t maxLen) const {
    std::string value;
    if (body.contains(key) && !body[key].is_null()) {
        value = body[key].is_string() ? body[key].get<std::string>() : body[key].dump();
    }
    value = util::trim(value);
    if (required && value.empty()) throw ApiError(400, "The field '" + key + "' is required.");
    if (value.size() > maxLen) throw ApiError(400, "The field '" + key + "' is too long.");
    return value;
}

double Ctx::number(const std::string& key, bool required) const {
    if (!body.contains(key) || body[key].is_null() || (body[key].is_string() && body[key].get<std::string>().empty())) {
        if (required) throw ApiError(400, "The field '" + key + "' is required.");
        return 0;
    }
    try {
        if (body[key].is_number()) return body[key].get<double>();
        return std::stod(body[key].get<std::string>());
    } catch (...) {
        throw ApiError(400, "The field '" + key + "' must be a number.");
    }
}

const std::string& Ctx::userId() const {
    static const std::string empty;
    return user ? (*user)["id"].get_ref<const std::string&>() : empty;
}

const std::string& Ctx::role() const {
    static const std::string empty;
    return user ? (*user)["role"].get_ref<const std::string&>() : empty;
}

std::string Ctx::userName() const { return user ? (*user)["name"].get<std::string>() : "Guest"; }

void Ctx::send(const json& data, int status) {
    res.status = status;
    res.set_content(data.dump(), "application/json; charset=utf-8");
}

// =====================================================
// Route wrapper
// =====================================================
httplib::Server::Handler Api::wrap(Access access, std::vector<std::string> roles, Handler handler) {
    return [this, access, roles, handler](const httplib::Request& req, httplib::Response& res) {
        std::lock_guard<std::recursive_mutex> lock(store_.mutex());
        Ctx ctx{req, res, store_};
        res.set_header("Cache-Control", "no-store");

        try {
            // 1. JSON body
            if (!req.body.empty() && req.get_header_value("Content-Type").find("application/json") != std::string::npos) {
                ctx.body = json::parse(req.body, nullptr, false);
                if (ctx.body.is_discarded() || !ctx.body.is_object())
                    throw ApiError(400, "Request body must be a JSON object.");
            }
            // Multipart forms (file uploads): copy plain text fields into the body.
            if (req.is_multipart_form_data()) {
                for (const auto& part : req.files)
                    if (part.second.filename.empty()) ctx.body[part.first] = part.second.content;
            }

            // 2. Current user from session cookie
            std::string token = svc::sessionTokenFromCookie(req);
            if (!token.empty()) {
                std::string tokenHash = util::sha256Hex(token);
                json* session = store_.findBy("auth_sessions", "token_hash", tokenHash);
                if (session && (*session)["expires"].get<long long>() > util::nowMs()) {
                    json* u = svc::user(store_, (*session)["user_id"]);
                    if (u && (*u)["status"] == "Active") ctx.user = u;
                } else if (session) {
                    svc::destroySession(store_, token);
                }
            }

            // 3. Access control (RBAC)
            if (access != Access::Public && !ctx.user)
                throw ApiError(401, "Please log in to continue.");
            if (access == Access::Roles) {
                bool allowed = false;
                for (const auto& r : roles) allowed = allowed || ctx.role() == r;
                if (!allowed) throw ApiError(403, "Your account role does not have access to this feature.");
            }

            // 4. Handler
            handler(ctx);
        } catch (const ApiError& e) {
            ctx.send({{"error", e.what()}}, e.status);
        } catch (const json::exception& e) {
            ctx.send({{"error", std::string("Invalid data: ") + e.what()}}, 400);
        } catch (const std::exception& e) {
            std::cerr << "[error] " << req.method << " " << req.path << ": " << e.what() << "\n";
            ctx.send({{"error", "An unexpected server error occurred."}}, 500);
        }

        // 5. Persist changes
        if (store_.isDirty()) {
            try { store_.save(); }
            catch (const std::exception& e) {
                std::cerr << "[database] Save failed: " << e.what() << "\n";
                res.headers.erase("Set-Cookie");
                ctx.send({{"error", "Database save failed. Please retry after checking the database connection."}}, 503);
            }
        }
    };
}

void Api::get(const std::string& p, Access a, std::vector<std::string> r, Handler h) { server_.Get(p, wrap(a, std::move(r), std::move(h))); }
void Api::post(const std::string& p, Access a, std::vector<std::string> r, Handler h) { server_.Post(p, wrap(a, std::move(r), std::move(h))); }
void Api::put(const std::string& p, Access a, std::vector<std::string> r, Handler h) { server_.Put(p, wrap(a, std::move(r), std::move(h))); }
void Api::del(const std::string& p, Access a, std::vector<std::string> r, Handler h) { server_.Delete(p, wrap(a, std::move(r), std::move(h))); }

// =====================================================
// Shared services
// =====================================================
namespace svc {

std::string sessionTokenFromCookie(const httplib::Request& req) {
    std::string cookies = req.get_header_value("Cookie");
    std::string key = std::string(SESSION_COOKIE) + "=";
    std::size_t pos = 0;
    while ((pos = cookies.find(key, pos)) != std::string::npos) {
        if (pos == 0 || cookies[pos - 1] == ' ' || cookies[pos - 1] == ';') {
            std::size_t start = pos + key.size();
            std::size_t end = cookies.find(';', start);
            return cookies.substr(start, end == std::string::npos ? std::string::npos : end - start);
        }
        pos += key.size();
    }
    return "";
}

std::string createSession(Store& db, const std::string& userId, bool remember) {
    std::string token = util::randomHex(32);
    long long lifetime = remember ? 30 * 24 * HOUR_MS : 12 * HOUR_MS;
    db.insert("auth_sessions", {{"id", util::randomHex(8)},
                                {"token_hash", util::sha256Hex(token)},
                                {"user_id", userId},
                                {"created", util::nowIso()},
                                {"expires", util::nowMs() + lifetime}});
    // Housekeeping: drop expired sessions
    json& sessions = db.table("auth_sessions");
    long long now = util::nowMs();
    for (auto it = sessions.begin(); it != sessions.end();) {
        if ((*it)["expires"].get<long long>() < now) it = sessions.erase(it);
        else ++it;
    }
    return token;
}

void destroySession(Store& db, const std::string& token) {
    db.removeBy("auth_sessions", "token_hash", util::sha256Hex(token));
}

void destroyAllSessions(Store& db, const std::string& userId) {
    db.removeBy("auth_sessions", "user_id", userId);
}

void audit(Store& db, const json* actor, const std::string& action, const std::string& record) {
    db.insert("audit_logs", {{"id", db.nextId("LOG-", 1, 4)},
                             {"actor_id", actor ? (*actor)["id"].get<std::string>() : "SYSTEM"},
                             {"administrator", actor ? (*actor)["name"].get<std::string>() : "System"},
                             {"role", actor ? (*actor)["role"].get<std::string>() : "System"},
                             {"action", action},
                             {"record", record},
                             {"date", util::nowHuman()},
                             {"timestamp", util::nowMs()}});
}

void notify(Store& db, const std::string& userId, const std::string& title, const std::string& message,
            const std::string& type) {
    db.insert("notifications", {{"id", db.nextId("NT-", 1, 4)},
                                {"user_id", userId},
                                {"title", title},
                                {"message", message},
                                {"type", type},
                                {"date", util::nowHuman()},
                                {"timestamp", util::nowMs()},
                                {"read", false}});
}

void sendEmail(Store& db, const std::string& to, const std::string& subject, const std::string& body) {
    std::string text = "----- SIMULATED EMAIL -----\nTo: " + to + "\nSubject: " + subject + "\n\n" + body +
                       "\n---------------------------\n";
    std::cout << "\n" << text << std::flush;
    std::ofstream out(db.dataDir() / "outbox.log", std::ios::app);
    out << "[" << util::nowIso() << "]\n" << text << "\n";
}

json* user(Store& db, const std::string& id) { return db.find("users", id); }

std::string userName(Store& db, const std::string& id) {
    json* u = user(db, id);
    return u ? (*u)["name"].get<std::string>() : "Unknown User";
}

json publicUser(const json& u) {
    json out = {{"id", u["id"]},
                {"name", u["name"]},
                {"email", u["email"]},
                {"role", u["role"]},
                {"status", u["status"]},
                {"initials", util::initials(u["name"])},
                {"emailVerified", u.value("email_verified", false)}};
    if (u.contains("student")) out["student"] = u["student"];
    return out;
}

json tutorCard(Store& db, const json& t) {
    (void)db;
    const json& p = t["tutor"];
    return {{"id", t["id"]},
            {"name", t["name"]},
            {"initials", util::initials(t["name"])},
            {"subject", p.value("subject", "")},
            {"rating", p.value("rating", 0.0)},
            {"reviews", p.value("reviews", 0)},
            {"price", p.value("price", 0)},
            {"availability", p.value("availability", "")},
            {"mode", p.value("mode", "online")},
            {"rank", p.value("rank", 99)},
            {"experience", p.value("experience", "")},
            {"bio", p.value("bio", "")},
            {"qualification", p.value("qualification", "")},
            {"document", p.value("document", "")},
            {"verification", p.value("verification", "Pending")},
            {"color", p.value("color", "teal")},
            {"email", t["email"]}};
}

json courseView(Store& db, const json& c, const std::string& studentId) {
    json view = c;
    view["tutor"] = userName(db, c["tutor_id"]);
    view["tutorId"] = c["tutor_id"];
    view.erase("tutor_id");
    int enrolled = 0;
    view["enrolled"] = false;
    for (const auto& e : db.table("enrollments")) {
        if (e["course_id"] != c["id"]) continue;
        ++enrolled;
        if (!studentId.empty() && e["student_id"] == studentId) {
            view["enrolled"] = true;
            int total = c.value("lessons", 20);
            int done = e.value("completed_lessons", 0);
            view["completedLessons"] = done;
            view["progress"] = total ? (done * 100) / total : 0;
        }
    }
    view["students"] = enrolled;
    return view;
}

json transactionView(Store& db, const json& t) {
    return {{"id", t["id"]},
            {"service", t["service"]},
            {"serviceType", t.value("service_type", "")},
            {"tutor", t.contains("tutor_id") && !t["tutor_id"].is_null() ? userName(db, t["tutor_id"]) : t.value("tutor_name", "—")},
            {"user", userName(db, t["user_id"])},
            {"date", t["date"]},
            {"amount", t["amount"]},
            {"paymentStatus", t["payment_status"]},
            {"escrowStatus", t["escrow_status"]},
            {"method", t["method"]},
            {"refundStatus", t.value("refund_status", "")}};
}

json saveUpload(Store& db, const httplib::MultipartFormData& file, const std::string& ownerId,
                const std::string& context) {
    static const std::vector<std::string> blocked = {".exe", ".bat", ".cmd", ".com", ".msi", ".dll", ".js",
                                                      ".vbs", ".ps1", ".sh", ".html", ".htm", ".svg", ".scr"};
    const std::size_t MAX_SIZE = 10 * 1024 * 1024;

    std::string original = file.filename.empty() ? "file" : file.filename;
    std::string lower = util::toLower(original);
    for (const auto& ext : blocked) {
        if (lower.size() >= ext.size() && lower.compare(lower.size() - ext.size(), ext.size(), ext) == 0)
            throw ApiError(400, "File type not allowed: " + original);
    }
    if (file.content.size() > MAX_SIZE) throw ApiError(400, "File is larger than 10 MB: " + original);

    std::string id = db.nextId("F-", 1, 4);
    std::string stored = id + "_" + util::safeFileName(original);
    std::ofstream out(db.uploadsDir() / stored, std::ios::binary);
    out.write(file.content.data(), static_cast<std::streamsize>(file.content.size()));

    json record = {{"id", id},
                   {"name", original.substr(0, 120)},
                   {"stored", stored},
                   {"size", file.content.size()},
                   {"content_type", file.content_type},
                   {"owner_id", ownerId},
                   {"context", context},
                   {"date", util::nowIso()}};
    db.insert("files", record);
    return {{"id", id}, {"name", record["name"]}, {"size", record["size"]}};
}

} // namespace svc
