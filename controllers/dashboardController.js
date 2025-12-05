// const db = require('../models/db');

// exports.overview = async (req, res) => {
//   const [[studentCount]] = await db.query("SELECT COUNT(*) AS count FROM users WHERE role='student'");
//   const [[facultyCount]] = await db.query("SELECT COUNT(*) AS count FROM users WHERE role='faculty'");
//   const [[courseCount]] = await db.query("SELECT COUNT(*) AS count FROM courses");
//   const [[enrollmentCount]] = await db.query("SELECT COUNT(*) AS count FROM enrollments");

//   const [attendanceSummary] = await db.query(`
//     SELECT status, COUNT(*) AS count 
//     FROM attendance 
//     GROUP BY status
//   `);

//   const [gradeSummary] = await db.query(`
//     SELECT grade, COUNT(*) AS count 
//     FROM grades 
//     GROUP BY grade
//   `);

//   res.render('dashboard/index', {
//     studentCount: studentCount.count,
//     facultyCount: facultyCount.count,
//     courseCount: courseCount.count,
//     enrollmentCount: enrollmentCount.count,
//     attendanceSummary,
//     gradeSummary
//   });
// };
// exports.overview = async (req, res) => {
//   const db = require('../models/db');

//   const [[studentCount]] = await db.query("SELECT COUNT(*) AS count FROM users WHERE role='student'");
//   const [[facultyCount]] = await db.query("SELECT COUNT(*) AS count FROM users WHERE role='faculty'");
//   const [[courseCount]] = await db.query("SELECT COUNT(*) AS count FROM courses");
//   const [[enrollmentCount]] = await db.query("SELECT COUNT(*) AS count FROM enrollments");

//   res.render('admin/dashboard', {
//     studentCount: studentCount.count,
//     facultyCount: facultyCount.count,
//     courseCount: courseCount.count,
//     enrollmentCount: enrollmentCount.count
//   });
// };

const db = require('../models/db');

exports.overview = async (req, res) => {
  try {
    const [[studentCount]] = await db.query("SELECT COUNT(*) AS count FROM users WHERE role='student'");
    const [[facultyCount]] = await db.query("SELECT COUNT(*) AS count FROM users WHERE role='faculty'");
    const [[courseCount]] = await db.query("SELECT COUNT(*) AS count FROM courses");
    const [[enrollmentCount]] = await db.query("SELECT COUNT(*) AS count FROM enrollments");

    const [attendanceSummary] = await db.query(`
      SELECT status, COUNT(*) AS count 
      FROM attendance 
      GROUP BY status
    `);

    const [gradeSummary] = await db.query(`
      SELECT grade, COUNT(*) AS count 
      FROM grades 
      GROUP BY grade
    `);

    res.render('admin/dashboard', {
      studentCount: studentCount.count,
      facultyCount: facultyCount.count,
      courseCount: courseCount.count,
      enrollmentCount: enrollmentCount.count,
      attendanceSummary,
      gradeSummary
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).send('Error loading dashboard');
  }
};