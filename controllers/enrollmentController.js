const Enrollment = require("../models/enrollmentModel");

exports.list = async (req, res) => {
  const [enrollments] = await Enrollment.getAll();
  res.render("enrollments/list", { enrollments });
};

exports.showEnrollForm = async (req, res) => {
  const [courses] = await Enrollment.getCourseList();
  res.render("enrollments/enroll", { courses, error: null, success: null });
};


exports.enroll = async (req, res) => {
  const student_id = req.session.user.id;
  const { course_id } = req.body;
  try {
    await Enrollment.create(student_id, course_id);
    const [courses] = await Enrollment.getCourseList();
    res.render("enrollments/enroll", {
      courses,
      error: null,
      success: "Successfully enrolled in the course!",
    });
  } catch (err) {
    console.error("Enrollment error:", err);
    const [courses] = await Enrollment.getCourseList();
    let errorMessage = "An error occurred while enrolling.";

    if (err.code === "ER_DUP_ENTRY") {
      errorMessage = "You are already enrolled in this course.";
    } else if (err.code === "ER_NO_REFERENCED_ROW_2") {
      errorMessage = "Invalid course selected.";
    }

    res.render("enrollments/enroll", {
      courses,
      error: errorMessage,
      success: null,
    });
  }
};

exports.myEnrollments = async (req, res) => {
  const student_id = req.session.user.id;
  const [enrollments] = await Enrollment.getByStudent(student_id);
  res.render("enrollments/my", { enrollments });
};

exports.delete = async (req, res) => {
  await Enrollment.remove(req.params.id);
  res.redirect("/enrollments");
};

// Admin: Manage all enrollments
exports.showManageForm = async (req, res) => {
  const db = require("../models/db");

  // Get all students
  const [students] = await db.query(
    "SELECT id, name, email FROM users WHERE role = 'student'"
  );

  // Get all courses
  const [courses] = await Enrollment.getCourseList();

  // Get all enrollments
  const [enrollments] = await Enrollment.getAll();

  res.render("enrollments/manage", {
    students,
    courses,
    enrollments,
    error: null,
    success: null,
  });
};

exports.adminEnroll = async (req, res) => {
  const { student_id, course_id } = req.body;
  const db = require("../models/db");

  try {
    await Enrollment.create(student_id, course_id);

    // Get fresh data
    const [students] = await db.query(
      "SELECT id, name, email FROM users WHERE role = 'student'"
    );
    const [courses] = await Enrollment.getCourseList();
    const [enrollments] = await Enrollment.getAll();

    res.render("enrollments/manage", {
      students,
      courses,
      enrollments,
      error: null,
      success: "Student successfully enrolled in the course!",
    });
  } catch (err) {
    console.error("Admin enrollment error:", err);

    // Get fresh data
    const [students] = await db.query(
      "SELECT id, name, email FROM users WHERE role = 'student'"
    );
    const [courses] = await Enrollment.getCourseList();
    const [enrollments] = await Enrollment.getAll();

    let errorMessage = "An error occurred while enrolling.";

    if (err.code === "ER_DUP_ENTRY") {
      errorMessage = "This student is already enrolled in this course.";
    } else if (err.code === "ER_NO_REFERENCED_ROW_2") {
      errorMessage = "Invalid student or course selected.";
    }

    res.render("enrollments/manage", {
      students,
      courses,
      enrollments,
      error: errorMessage,
      success: null,
    });
  }
};

exports.adminUnenroll = async (req, res) => {
  try {
    await Enrollment.remove(req.params.id);
    res.redirect("/enrollments/manage");
  } catch (err) {
    console.error("Unenroll error:", err);
    res.redirect("/enrollments/manage");
  }
};
