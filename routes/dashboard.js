const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { isLoggedIn, isRole } = require('../middleware/authMiddleware');

router.get('/', isLoggedIn, isRole('admin'), dashboardController.overview);

module.exports = router;