// =====================================================================
//  EduBridge Backend Server (C++17)
//
//  - Serves the HTML/CSS/JS frontend from the  frontend/  folder
//  - Provides the REST API under  /api/...
//  - Stores data in  data/edubridge.json  (created with sample data on
//    first run) and uploaded files in  data/uploads/
//
//  Usage:   EduBridge [--port 8080] [--frontend PATH] [--data PATH] [--no-browser]
//  Then open  http://localhost:8080
// =====================================================================
#include <cstdlib>
#include <iostream>
#include <string>
#include <vector>

#include "api.hpp"
#include "store.hpp"
#include "util.hpp"

#ifdef _WIN32
#include <windows.h>
#endif

namespace {

// Find the frontend folder relative to the executable or current directory.
fs::path locateFrontend(const fs::path& exeDir) {
    std::vector<fs::path> candidates = {exeDir / "frontend",          exeDir / ".." / "frontend",
                                        exeDir / ".." / ".." / "frontend", fs::current_path() / "frontend",
                                        fs::current_path() / ".." / "frontend"};
    for (const auto& c : candidates)
        if (fs::exists(c / "index.html")) return fs::weakly_canonical(c);
    return {};
}

void openBrowser(const std::string& url) {
#ifdef _WIN32
    std::string cmd = "start \"\" \"" + url + "\"";
#elif __APPLE__
    std::string cmd = "open \"" + url + "\" >/dev/null 2>&1 &";
#else
    std::string cmd = "xdg-open \"" + url + "\" >/dev/null 2>&1 &";
#endif
    int ignored = std::system(cmd.c_str());
    (void)ignored;
}

} // namespace

int main(int argc, char* argv[]) {
#ifdef _WIN32
    SetConsoleOutputCP(CP_UTF8);  // show names and symbols correctly in the console
#endif
    int port = 8080;
    fs::path frontendDir, dataDir;
    bool launchBrowser = true;

    for (int i = 1; i < argc; ++i) {
        std::string arg = argv[i];
        if (arg == "--port" && i + 1 < argc) port = std::atoi(argv[++i]);
        else if (arg == "--frontend" && i + 1 < argc) frontendDir = argv[++i];
        else if (arg == "--data" && i + 1 < argc) dataDir = argv[++i];
        else if (arg == "--no-browser") launchBrowser = false;
        else if (arg == "--help" || arg == "-h") {
            std::cout << "EduBridge server\n  --port N        port to listen on (default 8080)\n"
                         "  --frontend DIR  folder containing index.html\n"
                         "  --data DIR      folder for the database and uploads\n"
                         "  --no-browser    do not open the browser automatically\n";
            return 0;
        }
    }

    fs::path exeDir = fs::absolute(fs::path(argv[0])).parent_path();
    if (frontendDir.empty()) frontendDir = locateFrontend(exeDir);
    if (frontendDir.empty() || !fs::exists(frontendDir / "index.html")) {
        std::cerr << "Could not find the 'frontend' folder (with index.html).\n"
                     "Keep the executable next to the frontend folder or pass --frontend PATH.\n";
        std::cout << "Press Enter to exit...";
        std::cin.get();
        return 1;
    }
    if (dataDir.empty()) dataDir = frontendDir.parent_path() / "data";

    std::cout << "=============================================\n"
                 "   EduBridge Backend Server (C++)\n"
                 "=============================================\n"
              << "Frontend : " << frontendDir.string() << "\n"
              << "Data     : " << dataDir.string() << "\n";

    Store store(dataDir);
    try { store.open(); }
    catch (const std::exception& e) {
        std::cerr << "[database] " << e.what() << "\n";
        return 1;
    }

    httplib::Server server;
    server.set_payload_max_length(30 * 1024 * 1024);  // uploads up to 30 MB per request

    // Security headers for every response
    server.set_post_routing_handler([](const httplib::Request&, httplib::Response& res) {
        res.set_header("X-Content-Type-Options", "nosniff");
        res.set_header("X-Frame-Options", "SAMEORIGIN");
        res.set_header("Referrer-Policy", "same-origin");
    });

    // REST API modules
    Api api(server, store);
    registerAuthRoutes(api);
    registerCatalogRoutes(api);
    registerAssignmentRoutes(api);
    registerPaymentRoutes(api);
    registerSessionRoutes(api);
    registerCommunityRoutes(api);
    registerParentRoutes(api);
    registerAdminRoutes(api);
    registerAiRoutes(api);
    registerDashboardRoutes(api);

    api.get("/api/health", Access::Public, {}, [](Ctx& ctx) {
        ctx.send({{"status", "ok"}, {"service", "EduBridge"}, {"time", util::nowIso()}});
    });

    // Unknown API paths -> JSON 404; static files from the frontend folder
    server.set_error_handler([](const httplib::Request& req, httplib::Response& res) {
        if (req.path.rfind("/api/", 0) == 0 && res.body.empty())
            res.set_content(json({{"error", "API endpoint not found."}}).dump(), "application/json");
    });
    if (!server.set_mount_point("/", frontendDir.string())) {
        std::cerr << "Could not serve the frontend folder.\n";
        return 1;
    }
    server.set_file_extension_and_mimetype_mapping("js", "text/javascript; charset=utf-8");
    server.set_file_extension_and_mimetype_mapping("html", "text/html; charset=utf-8");
    server.set_file_extension_and_mimetype_mapping("css", "text/css; charset=utf-8");

    std::string url = "http://localhost:" + std::to_string(port) + "/";
    if (!server.bind_to_port("0.0.0.0", port)) {
        std::cerr << "Port " << port << " is already in use. Try:  EduBridge --port 8090\n";
        std::cout << "Press Enter to exit...";
        std::cin.get();
        return 1;
    }

    std::cout << "\nServer running at " << url << "\n"
              << "Demo password for all sample accounts: Password@123\n"
              << "  Student : ayesha@example.com\n"
              << "  Tutor   : ali@example.com\n"
              << "  Parent  : fatima@example.com\n"
              << "  Admin   : admin@edubridge.com\n"
              << "Simulated e-mails (verification / reset links) appear in this window.\n"
              << "Press Ctrl+C to stop the server.\n\n";

    if (launchBrowser) openBrowser(url);
    server.listen_after_bind();
    return 0;
}
