const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { isLoggedIn, isRole } = require('../middleware/authMiddleware');

router.get('/dashboard', isLoggedIn, isRole('student'), studentController.dashboard);

module.exports = router;