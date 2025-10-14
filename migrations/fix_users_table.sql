-- First, use the correct database
USE defaultdb;

-- Drop the existing table if it exists
DROP TABLE IF EXISTS users;

-- Create the users table with all required columns
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  firstName VARCHAR(255) DEFAULT NULL,
  lastName VARCHAR(255) DEFAULT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_username (username),
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Optional: Insert sample users (password for all is: "password123")
INSERT INTO users (username, email, password, firstName, lastName) VALUES
('admin', 'admin@example.com', '$2b$10$X5xVQq7QH/p.rZ7YmQBYMuI0gWYZc.gI4lFqGZZGVWvWZEHRUF5lG', 'Admin', 'User'),
('john_doe', 'john@example.com', '$2b$10$X5xVQq7QH/p.rZ7YmQBYMuI0gWYZc.gI4lFqGZZGVWvWZEHRUF5lG', 'John', 'Doe'),
('jane_smith', 'jane@example.com', '$2b$10$X5xVQq7QH/p.rZ7YmQBYMuI0gWYZc.gI4lFqGZZGVWvWZEHRUF5lG', 'Jane', 'Smith');

-- Verify the table structure
DESCRIBE users;
