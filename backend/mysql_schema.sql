CREATE DATABASE IF NOT EXISTS retail_nova;
USE retail_nova;

CREATE TABLE zones (
  id VARCHAR(32) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  x INT NOT NULL,
  y INT NOT NULL,
  density INT NOT NULL,
  trend INT NOT NULL,
  type VARCHAR(40) NOT NULL
);

CREATE TABLE zone_edges (
  from_zone_id VARCHAR(32) NOT NULL,
  to_zone_id VARCHAR(32) NOT NULL,
  PRIMARY KEY (from_zone_id, to_zone_id),
  FOREIGN KEY (from_zone_id) REFERENCES zones(id),
  FOREIGN KEY (to_zone_id) REFERENCES zones(id)
);

CREATE TABLE shelves (
  id VARCHAR(32) PRIMARY KEY,
  zone_id VARCHAR(32) NOT NULL,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(80) NOT NULL,
  stock INT NOT NULL,
  capacity INT NOT NULL,
  gap_percent INT NOT NULL,
  velocity INT NOT NULL,
  last_scan VARCHAR(40) NOT NULL,
  FOREIGN KEY (zone_id) REFERENCES zones(id)
);

CREATE TABLE products (
  sku VARCHAR(32) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  zone_id VARCHAR(32) NOT NULL,
  shelf_id VARCHAR(32) NOT NULL,
  aisle VARCHAR(16) NOT NULL,
  FOREIGN KEY (zone_id) REFERENCES zones(id)
);

CREATE TABLE restock_tasks (
  id VARCHAR(32) PRIMARY KEY,
  shelf_id VARCHAR(32) NOT NULL,
  title VARCHAR(160) NOT NULL,
  units INT NOT NULL,
  priority VARCHAR(40) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  completed_at DATETIME NULL,
  FOREIGN KEY (shelf_id) REFERENCES shelves(id)
);

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  role ENUM('customer', 'staff', 'manager', 'owner') NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(128) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE login_otps (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(160) NOT NULL,
  role ENUM('customer', 'staff', 'manager', 'owner') NOT NULL,
  otp_hash VARCHAR(128) NOT NULL,
  expires_at DATETIME NOT NULL,
  used_at DATETIME NULL
);
