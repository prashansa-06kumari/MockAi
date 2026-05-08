CREATE DATABASE IF NOT EXISTS mock_interview_db;
USE mock_interview_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS interviews (
    interview_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    selected_role VARCHAR(255) NOT NULL,
    difficulty VARCHAR(50) NOT NULL,
    score INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS questions (
    question_id INT AUTO_INCREMENT PRIMARY KEY,
    interview_id INT,
    question_text TEXT NOT NULL,
    AI_expected_answer TEXT,
    FOREIGN KEY (interview_id) REFERENCES interviews(interview_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS answers (
    answer_id INT AUTO_INCREMENT PRIMARY KEY,
    question_id INT,
    user_answer TEXT NOT NULL,
    AI_feedback TEXT,
    score INT DEFAULT 0,
    FOREIGN KEY (question_id) REFERENCES questions(question_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS coding_rounds (
    coding_round_id INT AUTO_INCREMENT PRIMARY KEY,
    interview_id INT,
    code TEXT,
    language VARCHAR(50),
    execution_result TEXT,
    AI_review TEXT,
    FOREIGN KEY (interview_id) REFERENCES interviews(interview_id) ON DELETE CASCADE
);
