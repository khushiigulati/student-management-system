const Attendance = require("../models/attendanceModel");

exports.showMarkForm = async (req, res) => {
  const [courses] = await Attendance.getCourseList();
  res.render("attendance/selectCourse", { courses });
};

exports.viewAll = async (req, res) => {
  const db = require("../models/db");

  // Get selected date from query parameter or use today's date
  const selectedDate = req.query.date || new Date().toISOString().split("T")[0];
  const error = req.query.error || null;

  // Get all attendance records for the selected date
  const [records] = await db.query(
    `
    SELECT a.*, u.name AS student_name, c.name AS course_name, c.code AS course_code
    FROM attendance a
    JOIN users u ON a.student_id = u.id
    JOIN courses c ON a.course_id = c.course_id
    WHERE DATE(a.date) = ?
    ORDER BY c.name, u.name
  `,
    [selectedDate]
  );

  // Get attendance summary for the selected date
  const [summary] = await db.query(
    `
    SELECT 
      COUNT(*) AS total,
      SUM(CASE WHEN status = 'Present' THEN 1 ELSE 0 END) AS present,
      SUM(CASE WHEN status = 'Absent' THEN 1 ELSE 0 END) AS absent
    FROM attendance
    WHERE DATE(date) = ?
  `,
    [selectedDate]
  );

  res.render("attendance/view", {
    records,
    selectedDate,
    summary: summary[0] || { total: 0, present: 0, absent: 0 },
    error
  });
};

exports.loadStudents = async (req, res) => {
  const course_id = req.body.course_id;
  const [students] = await Attendance.getStudentList(course_id);
  res.render("attendance/mark", { students, course_id });
};

exports.mark = async (req, res) => {
  const { course_id, date } = req.body;
  const db = require('../models/db');
  
  try {
    // Check if attendance already exists for this course and date
    const [existing] = await db.query(`
      SELECT COUNT(*) as count 
      FROM attendance 
      WHERE course_id = ? AND DATE(date) = ?
    `, [course_id, date]);
    
    if (existing[0].count > 0) {
      // Attendance already marked for this date
      return res.redirect(`/attendance?date=${date}&error=duplicate`);
    }
    
    // Mark attendance for all students
    const entries = Object.entries(req.body).filter(([key]) =>
      key.startsWith("status_")
    );
    
    for (const [key, value] of entries) {
      const student_id = key.split("_")[1];
      await Attendance.mark({ student_id, course_id, date, status: value });
    }

    // Redirect to attendance view with the marked date
    res.redirect(`/attendance?date=${date}`);
  } catch (err) {
    console.error('Attendance marking error:', err);
    
    if (err.code === 'ER_DUP_ENTRY') {
      // Duplicate entry error
      return res.redirect(`/attendance?date=${date}&error=duplicate`);
    }
    
    res.status(500).send('Error marking attendance. Please try again.');
  }
};

exports.viewStudent = async (req, res) => {
  const student_id = req.session.user.id;
  const [records] = await Attendance.getStudentAttendance(student_id);
  res.render("attendance/my", { records });
};

exports.viewCourse = async (req, res) => {
  const course_id = req.params.id;
  const [records] = await Attendance.getByCourse(course_id);
  res.render("attendance/course", { records });
};
