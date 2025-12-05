const Student = require('../models/studentModel');

exports.list = async (req, res) => {
  const [students] = await Student.getAll();
  res.render('students/list', { students });
};

exports.showAddForm = (req, res) => {
  res.render('students/add');
};

exports.add = async (req, res) => {
  await Student.create(req.body);
  res.redirect('/students');
};

exports.showEditForm = async (req, res) => {
  const [student] = await Student.getById(req.params.id);
  res.render('students/edit', { student: student[0] });
};

exports.edit = async (req, res) => {
  await Student.update(req.params.id, req.body);
  res.redirect('/students');
};

exports.delete = async (req, res) => {
  await Student.remove(req.params.id);
  res.redirect('/students');
};
exports.dashboard = async (req, res) => {
  const student_id = req.session.user.id;
  const db = require('../models/db');

  const [courses] = await db.query(`
    SELECT c.name, c.code, c.semester 
    FROM enrollments e 
    JOIN courses c ON e.course_id = c.course_id 
    WHERE e.student_id = ?
  `, [student_id]);

  const [attendance] = await db.query(`
    SELECT a.date, a.status, c.name AS course_name 
    FROM attendance a 
    JOIN courses c ON a.course_id = c.course_id 
    WHERE a.student_id = ?
    ORDER BY a.date DESC
  `, [student_id]);

  const [grades] = await db.query(`
    SELECT g.grade, c.name AS course_name 
    FROM grades g 
    JOIN courses c ON g.course_id = c.course_id 
    WHERE g.student_id = ?
  `, [student_id]);

  res.render('student/dashboard', {
    user: req.session.user,
    courses,
    attendance,
    grades
  });
};