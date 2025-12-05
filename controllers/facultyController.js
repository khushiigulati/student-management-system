const db = require('../models/db');

exports.dashboard = async (req, res) => {
  const faculty_id = req.session.user.id;

  const [courses] = await db.query(`
    SELECT * FROM courses WHERE faculty_id = ?
  `, [faculty_id]);

  const [attendanceCount] = await db.query(`
    SELECT COUNT(*) AS total FROM attendance 
    WHERE course_id IN (SELECT course_id FROM courses WHERE faculty_id = ?)
  `, [faculty_id]);

  const [gradeCount] = await db.query(`
    SELECT COUNT(*) AS total FROM grades 
    WHERE course_id IN (SELECT course_id FROM courses WHERE faculty_id = ?)
  `, [faculty_id]);

  res.render('faculty/dashboard', {
    user: req.session.user,
    courses,
    attendanceTotal: attendanceCount[0].total,
    gradeTotal: gradeCount[0].total
  });
};
exports.attendanceForm = async (req, res) => {
  const course_id = req.params.course_id;

  const [students] = await db.query(`
    SELECT u.id, u.name FROM enrollments e
    JOIN users u ON e.student_id = u.id
    WHERE e.course_id = ?
  `, [course_id]);

  res.render('faculty/attendanceForm', { students, course_id });
};

exports.markAttendance = async (req, res) => {
  const course_id = req.params.course_id;
  const date = req.body.date;

  const entries = Object.entries(req.body).filter(([key]) => key.startsWith('status_'));

  for (const [key, value] of entries) {
    const student_id = key.split('_')[1];
    await db.query(
      'INSERT INTO attendance (student_id, course_id, date, status) VALUES (?, ?, ?, ?)',
      [student_id, course_id, date, value]
    );
  }

  res.redirect('/faculty/dashboard');
};
exports.gradeForm = async (req, res) => {
  const course_id = req.params.course_id;

  const [students] = await db.query(`
    SELECT u.id, u.name FROM enrollments e
    JOIN users u ON e.student_id = u.id
    WHERE e.course_id = ?
  `, [course_id]);

  res.render('faculty/gradeForm', { students, course_id });
};

exports.assignGrades = async (req, res) => {
  const course_id = req.params.course_id;

  const entries = Object.entries(req.body).filter(([key]) => key.startsWith('grade_'));

  for (const [key, value] of entries) {
    const student_id = key.split('_')[1];
    await db.query(
      'INSERT INTO grades (student_id, course_id, grade) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE grade = ?',
      [student_id, course_id, value, value]
    );
  }

  res.redirect('/faculty/dashboard');
};