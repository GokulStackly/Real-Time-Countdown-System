CREATE DATABASE IF NOT EXISTS event_countdown;

USE event_countdown;

CREATE TABLE IF NOT EXISTS events (
    id INT PRIMARY KEY AUTO_INCREMENT,
    event_name VARCHAR(255) NOT NULL,
    registration_deadline DATETIME NOT NULL,
    status ENUM('OPEN', 'CLOSED') DEFAULT 'OPEN',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert a test event.
-- Note: Modify the deadline to test different scenarios.
INSERT INTO events (event_name, registration_deadline, status)
VALUES ('Annual Event Registration', '2026-08-30 18:00:00', 'OPEN');
