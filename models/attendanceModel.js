const db = require('./db');

exports.getByCourse = (course_id) => {
  return db.query(`
    SELECT a.*, u.name AS student_name 
    FROM attendance a
    JOIN users u ON a.student_id = u.id
    WHERE a.course_id = ?
    ORDER BY a.date DESC
  `, [course_id]);
};

exports.mark = (data) => {
  const { student_id, course_id, date, status } = data;
  return db.query(
    'INSERT INTO attendance (student_id, course_id, date, status) VALUES (?, ?, ?, ?)',
    [student_id, course_id, date, status]
  );
};

exports.getStudentAttendance = (student_id) => {
  return db.query(`
    SELECT a.*, c.name AS course_name 
    FROM attendance a
    JOIN courses c ON a.course_id = c.course_id
    WHERE a.student_id = ?
    ORDER BY a.date DESC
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