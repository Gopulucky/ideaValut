-- IdeaVault Database Schema
-- Run this once to set up your database

CREATE DATABASE IF NOT EXISTS ideavault;

USE ideavault;

CREATE TABLE IF NOT EXISTS ideas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category ENUM('App', 'Business', 'Social', 'Random', 'Other') DEFAULT 'Other',
  status ENUM('Captured', 'Exploring', 'Building', 'Done', 'Dropped') DEFAULT 'Captured',
  notes TEXT,
  date_logged DATE DEFAULT (CURRENT_DATE),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Seed data (optional — remove if you want a clean start)
INSERT INTO ideas (title, description, category, status, notes) VALUES
  ('AI Study Buddy', 'An app that quizzes you using spaced repetition and adapts to your learning style', 'App', 'Captured', NULL),
  ('Campus Food Co-op', 'Students share home-cooked meals instead of ordering delivery — cheaper and healthier', 'Social', 'Exploring', 'Talked to Anti-Gravity: The key challenge is trust and food safety. Maybe start with a small pilot in one hostel.'),
  ('Freelance Invoice Tool', 'Simple tool for freelancers to generate and track invoices with payment reminders', 'Business', 'Building', 'Core insight: Most freelancers use Google Docs for invoices. Beat that with one-click generation.');
