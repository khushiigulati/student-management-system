const db = require('./db');

exports.getAll = () => {
  return db.query(`
    SELECT e.*, u.name AS student_name, c.name AS course_name 
    FROM enrollments e
    JOIN users u ON e.student_id = u.id
    JOIN courses c ON e.course_id = c.course_id
  `);
};

exports.getByStudent = (student_id) => {
  return db.query(`
    SELECT e.*, c.name AS course_name 
    FROM enrollments e
    JOIN courses c ON e.course_id = c.course_id
    WHERE e.student_id = ?
  `, [student_id]);
};

exports.create = (student_id, course_id) => {
  return db.query(
    'INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)',
    [student_id, course_id]
  );
};

exports.remove = (id) => {
  return db.query('DELETE FROM enrollments WHERE enrollment_id = ?', [id]);
};

exports.getCourseList = () => {
  return db.query('SELECT course_id, name FROM courses');
};