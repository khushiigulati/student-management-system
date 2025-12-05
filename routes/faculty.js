const express = require('express');
const router = express.Router();
const { isLoggedIn, isRole } = require('../middleware/authMiddleware');
const facultyController = require('../controllers/facultyController');
router.get('/attendance/:course_id', isLoggedIn, isRole('faculty'), facultyController.attendanceForm);
router.post('/attendance/:course_id', isLoggedIn, isRole('faculty'), facultyController.markAttendance);
router.get('/dashboard', isLoggedIn, isRole('faculty'), facultyController.dashboard);
router.get('/grades/:course_id', isLoggedIn, isRole('faculty'), facultyController.gradeForm);
router.post('/grades/:course_id', isLoggedIn, isRole('faculty'), facultyController.assignGrades);

module.exports = router;