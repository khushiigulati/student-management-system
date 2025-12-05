const db = require('./db');

exports.getAll = () => {
  return db.query(`
    SELECT g.*, u.name AS student_name, c.name AS course_name 
    FROM grades g
    JOIN users u ON g.student_id = u.id
    JOIN courses c ON g.course_id = c.course_id
  `);
};

exports.getByStudent = (student_id) => {
  return db.query(`
    SELECT g.*, c.name AS course_name 
    FROM grades g
    JOIN courses c ON g.course_id = c.course_id
    WHERE g.student_id = ?
  `, [student_id]);
};

exports.getCourseList = () => {
  return db.query('SELECT course_id, name FROM courses');
};

exports.getStudentList = (course_id) => {
  return db.query(`
    SELECT u.id, u.name 
    FROM enrollments e
    JOIN users u ON e.student_id = u.id
    WHERE e.course_id = ?
  `, [course_id]);
};

exports.assign = (student_id, course_id, grade) => {
  return db.query(
    'INSERT INTO grades (student_id, course_id, grade) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE grade = ?',
    [student_id, course_id, grade, grade]
  );
};