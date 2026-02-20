CREATE DATABASE govt_portal;
USE govt_portal;

-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    mobile VARCHAR(15) NOT NULL,
    dob DATE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('student', 'admin') DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Jobs / Posts Table
CREATE TABLE jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    type ENUM('job', 'admit_card', 'result') NOT NULL,
    link VARCHAR(255) DEFAULT '#',
    is_new BOOLEAN DEFAULT TRUE,
    posted_date DATE DEFAULT (CURRENT_DATE)
);

-- Applications Table
CREATE TABLE applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    job_id INT,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    photo_path VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (job_id) REFERENCES jobs(id)
);

-- Results Table
CREATE TABLE results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    exam_name VARCHAR(100),
    roll_number VARCHAR(50),
    candidate_name VARCHAR(100),
    marks VARCHAR(10),
    status VARCHAR(20), -- Pass/Fail
    UNIQUE(exam_name, roll_number)
);

-- Seed Data
INSERT INTO jobs (title, type, link) VALUES 
('UPSC Civil Services 2026 Apply Online', 'job', '#'),
('SSC CGL 2025 Final Result', 'result', '#'),
('RRB NTPC Admit Card Download', 'admit_card', '#');

INSERT INTO results (exam_name, roll_number, candidate_name, marks, status) VALUES 
('SSC CGL 2025', '123456', 'Amit Kumar', '85', 'Pass');