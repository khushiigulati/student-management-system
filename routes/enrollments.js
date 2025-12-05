const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/enrollmentController');
const { isLoggedIn, isRole } = require('../middleware/authMiddleware');

router.get('/', isLoggedIn, isRole('admin'), enrollmentController.list);
router.get('/enroll', isLoggedIn, isRole('student', 'admin'), enrollmentController.showEnrollForm);
router.post('/enroll', isLoggedIn, isRole('student','admin'), enrollmentController.enroll);
router.get('/my', isLoggedIn, isRole('student', 'admin'), enrollmentController.myEnrollments);
router.get('/delete/:id', isLoggedIn, isRole('admin'), enrollmentController.delete);

// Admin enrollment management
router.get('/manage', isLoggedIn, isRole('admin'), enrollmentController.showManageForm);
router.post('/manage/enroll', isLoggedIn, isRole('admin'), enrollmentController.adminEnroll);
router.post('/manage/unenroll/:id', isLoggedIn, isRole('admin'), enrollmentController.adminUnenroll);

module.exports = router;