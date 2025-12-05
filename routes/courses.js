const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const { isLoggedIn, isRole } = require('../middleware/authMiddleware');

router.get('/', isLoggedIn, courseController.list);
router.get('/add', isLoggedIn, isRole('admin'), courseController.showAddForm);
router.post('/add', isLoggedIn, isRole('admin'), courseController.add);
router.get('/edit/:id', isLoggedIn, isRole('admin'), courseController.showEditForm);
router.post('/edit/:id', isLoggedIn, isRole('admin'), courseController.edit);
router.get('/delete/:id', isLoggedIn, isRole('admin'), courseController.delete);

module.exports = router;