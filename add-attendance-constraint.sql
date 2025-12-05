-- Add unique constraint to attendance table to prevent duplicate entries
-- Run this if you already have the database created

USE student_system;

-- Add unique constraint on student_id, course_id, and date
ALTER TABLE attendance 
ADD UNIQUE KEY unique_attendance (student_id, course_id, date);
