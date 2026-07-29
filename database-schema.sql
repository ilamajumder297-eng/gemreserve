-- Database schema for Cloudpanel MySQL setup
-- All timestamps are stored in UTC.

CREATE DATABASE IF NOT EXISTS `Gemreserve` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `Gemreserve`;

CREATE TABLE IF NOT EXISTS `admins` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `name` VARCHAR(255) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `investors` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `name` VARCHAR(255) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Example seed data (use hashed passwords in production)
INSERT IGNORE INTO `admins` (`email`, `name`, `password_hash`) VALUES
  ('admin@gemreserve.io', 'Admin', '$2a$10$u7WlNQ6r6wBFlCGkxqdj1e9I5YkPHiNfdP/Q/TJXXk.V3C0U0Gh3i');

INSERT IGNORE INTO `investors` (`email`, `name`, `password_hash`) VALUES
  ('investor@gemreserve.io', 'Investor', '$2a$10$u7WlNQ6r6wBFlCGkxqdj1e9I5YkPHiNfdP/Q/TJXXk.V3C0U0Gh3i');
