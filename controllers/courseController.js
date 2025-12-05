const Course = require('../models/courseModel');

exports.list = async (req, res) => {
  const [courses] = await Course.getAll();
  res.render('courses/list', { courses });
};

exports.showAddForm = async (req, res) => {
  const [facultyList] = await Course.getFacultyList();
  res.render('courses/add', { facultyList, error: null });
};

exports.add = async (req, res) => {
  try {
    await Course.create(req.body);
    res.redirect('/courses');
  } catch (err) {
    console.error('Error adding course:', err);
    const [facultyList] = await Course.getFacultyList();
    res.render('courses/add', { 
      facultyList, 
      error: 'Error adding course. Make sure the selected faculty exists.' 
    });
  }
};

exports.showEditForm = async (req, res) => {
  const [course] = await Course.getById(req.params.id);
  const [facultyList] = await Course.getFacultyList();
  res.render('courses/edit', { course: course[0], facultyList });
};

exports.edit = async (req, res) => {
  await Course.update(req.params.id, req.body);
  res.redirect('/courses');
};

exports.delete = async (req, res) => {
  await Course.remove(req.params.id);
  res.redirect('/courses');
};