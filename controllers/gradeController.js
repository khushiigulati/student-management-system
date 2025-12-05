const Grade = require('../models/gradeModel');

exports.showCourseSelect = async (req, res) => {
  const [courses] = await Grade.getCourseList();
  res.render('grades/selectCourse', { courses });
};

exports.loadStudents = async (req, res) => {
  const course_id = req.body.course_id;
  const [students] = await Grade.getStudentList(course_id);
  res.render('grades/assign', { students, course_id });
};

exports.assign = async (req, res) => {
  const { course_id } = req.body;
  const entries = Object.entries(req.body).filter(([key]) => key.startsWith('grade_'));
  for (const [key, value] of entries) {
    const student_id = key.split('_')[1];
    // Only assign if grade value is not empty
    if (value && value.trim() !== '') {
      await Grade.assign(student_id, course_id, value);
    }
  }
  
  // Redirect based on user role
  const userRole = req.session.user.role;
  if (userRole === 'admin') {
    res.redirect('/grades');
  } else if (userRole === 'faculty') {
    res.redirect('/faculty/dashboard');
  } else {
    res.redirect('/grades/my');
  }
};

exports.viewAll = async (req, res) => {
  const [grades] = await Grade.getAll();
  res.render('grades/list', { grades });
};

exports.viewStudent = async (req, res) => {
  const student_id = req.session.user.id;
  const [grades] = await Grade.getByStudent(student_id);
  res.render('grades/my', { grades });
};