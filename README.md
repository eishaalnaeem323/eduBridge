# EduBridge MySQL adapter

This patch preserves all existing routes and the frontend. Apply to a copy of EduBridge_Submission. Run database/schema.sql in MySQL Workbench as root, then create a dedicated account with SELECT, INSERT, UPDATE, DELETE on edubridge.*. Set EB_DB_PASSWORD, then build and run using MSYS2 UCRT64. See chat instructions.

There are 23 application tables and one metadata table. Each record has a primary key, row order and JSON payload; selected fields are generated SQL columns. This is an intentionally minimal hybrid model, not a fully normalized relational schema or a multi-server design. The original seed and files are unchanged. Existing data/edubridge.json is imported only if the SQL tables are empty and no initialization marker exists; it is never deleted. Uploaded files stay on disk. Do not manually modify SQL records while the server is running: records are cached in memory. Run only one EduBridge process per database. Never commit passwords, data or executable build artifacts. Existing demo-only limitations remain.

Build: use backend/build_mysql_windows.sh in UCRT64, or CMake with pkg-config and libmariadb on Linux. The original JSON executable is not replaced by the Windows build script.
