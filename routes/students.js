const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { isLoggedIn, isRole } = require('../middleware/authMiddleware');

router.get('/', isLoggedIn, studentController.list);
router.get('/add', isLoggedIn, isRole('admin'), studentController.showAddForm);
router.post('/add', isLoggedIn, isRole('admin'), studentController.add);
router.get('/edit/:id', isLoggedIn, isRole('admin'), studentController.showEditForm);
router.post('/edit/:id', isLoggedIn, isRole('admin'), studentController.edit);
router.get('/delete/:id', isLoggedIn, isRole('admin'), studentController.delete);

module.exports = router;