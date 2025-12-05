const express = require('express');
const router = express.Router();
const { isLoggedIn, isRole } = require('../middleware/authMiddleware');
const dashboardController = require('../controllers/dashboardController');
const studentController = require('../controllers/studentController')
const facultyController = require('../controllers/facultyController')

router.get('/dashboard', isLoggedIn, isRole('admin'), dashboardController.overview);

// router.get('/student/dashboard', isLoggedIn, isRole('student', 'admin'), studentController.dashboard);
// router.get('/faculty/dashboard', isLoggedIn, isRole('faculty', 'admin'), facultyController.dashboard);


module.exports = router;