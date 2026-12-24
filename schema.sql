-- EduBridge MySQL 8.0+ schema: one record per row; nested objects preserved as JSON.
CREATE DATABASE IF NOT EXISTS edubridge CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
USE edubridge;

CREATE TABLE IF NOT EXISTS `assignments` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `student_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.student_id')), 'null')) STORED,
  `title` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.title')), 'null')) STORED,
  `status` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.status')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `attendance` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `student_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.student_id')), 'null')) STORED,
  `session_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.session_id')), 'null')) STORED,
  `status` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.status')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `audit_logs` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `actor_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.actor_id')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `auth_sessions` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `user_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.user_id')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `content_reports` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `reporter_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.reporter_id')), 'null')) STORED,
  `status` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.status')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `courses` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `title` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.title')), 'null')) STORED,
  `subject` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.subject')), 'null')) STORED,
  `tutor_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.tutor_id')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `disputes` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `transaction_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.transaction_id')), 'null')) STORED,
  `status` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.status')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `enrollments` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `student_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.student_id')), 'null')) STORED,
  `course_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.course_id')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `files` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `owner_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.owner_id')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `live_sessions` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `tutor_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.tutor_id')), 'null')) STORED,
  `title` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.title')), 'null')) STORED,
  `status` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.status')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `milestones` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `student_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.student_id')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `notifications` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `user_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.user_id')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `parent_links` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `parent_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.parent_id')), 'null')) STORED,
  `student_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.student_id')), 'null')) STORED,
  `status` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.status')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `posts` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `author_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.author_id')), 'null')) STORED,
  `title` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.title')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `progress_reports` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `student_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.student_id')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `proposals` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `assignment_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.assignment_id')), 'null')) STORED,
  `tutor_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.tutor_id')), 'null')) STORED,
  `status` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.status')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `session_files` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `session_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.session_id')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `session_messages` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `session_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.session_id')), 'null')) STORED,
  `user_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.user_id')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `suggestions` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `student_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.student_id')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `tokens` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `user_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.user_id')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `transactions` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `user_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.user_id')), 'null')) STORED,
  `tutor_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.tutor_id')), 'null')) STORED,
  `payment_status` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.payment_status')), 'null')) STORED,
  `escrow_status` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.escrow_status')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `tutoring_requests` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `student_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.student_id')), 'null')) STORED,
  `tutor_id` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.tutor_id')), 'null')) STORED,
  `status` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.status')), 'null')) STORED
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `users` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `row_order` BIGINT UNSIGNED NOT NULL,
  `payload` JSON NOT NULL,
  UNIQUE KEY `uq_row_order` (`row_order`),
  `email` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.email')), 'null')) STORED,
  `name` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.name')), 'null')) STORED,
  `role` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.role')), 'null')) STORED,
  `status` VARCHAR(255) GENERATED ALWAYS AS (NULLIF(JSON_UNQUOTE(JSON_EXTRACT(`payload`, '$.status')), 'null')) STORED,
  UNIQUE KEY `uq_email` (`email`)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `store_metadata` (
  `id` VARCHAR(128) NOT NULL PRIMARY KEY,
  `payload` JSON NOT NULL
) ENGINE=InnoDB;
