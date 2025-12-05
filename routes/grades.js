const express = require('express');
const router = express.Router();
const gradeController = require('../controllers/gradeController');
const { isLoggedIn, isRole } = require('../middleware/authMiddleware');

router.get('/', isLoggedIn, isRole('admin'), gradeController.viewAll);
router.get('/assign', isLoggedIn, isRole('faculty'), gradeController.showCourseSelect);
router.post('/load', isLoggedIn, isRole('faculty'), gradeController.loadStudents);
router.post('/assign', isLoggedIn, isRole('faculty'), gradeController.assign);
router.get('/my', isLoggedIn, isRole('student'), gradeController.viewStudent);

module.exports = router;