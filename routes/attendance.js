const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const { isLoggedIn, isRole } = require('../middleware/authMiddleware');

// router.get('/', isLoggedIn, isRole('faculty'), attendanceController.showMarkForm);
// router.post('/load', isLoggedIn, isRole('faculty'), attendanceController.loadStudents);
// router.post('/mark', isLoggedIn, isRole('faculty'), attendanceController.mark);
// router.get('/my', isLoggedIn, isRole('student'), attendanceController.viewStudent);
// router.get('/course/:id', isLoggedIn, isRole('admin'), attendanceController.viewCourse);

router.get('/', isLoggedIn, isRole('faculty', 'admin'), attendanceController.viewAll);
router.get('/mark', isLoggedIn, isRole('faculty', 'admin'), attendanceController.showMarkForm);
router.post('/load', isLoggedIn, isRole('faculty', 'admin'), attendanceController.loadStudents);
router.post('/mark', isLoggedIn, isRole('faculty', 'admin'), attendanceController.mark);
router.get('/my', isLoggedIn, isRole('student', 'admin'), attendanceController.viewStudent);

module.exports = router;