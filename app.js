const express = require('express');
const session = require('express-session');
const csrf = require('csurf');
const path = require('path');
require('dotenv').config();

const app = express();

// Body parser
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Session setup
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    httpOnly: true,
    secure: false // Set to true if using HTTPS
  }
}));

// CSRF protection
app.use(csrf());

// Pass CSRF token and user to all views
app.use((req, res, next) => {
  res.locals.csrfToken = req.csrfToken();
  res.locals.user = req.session.user;
  next();
});

// View engine
app.set('view engine', 'ejs');

// Routes
const authRoutes = require('./routes/auth');
const studentsRoutes = require('./routes/students');

app.use('/', authRoutes);
app.use('/students', studentsRoutes);

app.get('/', (req, res) => res.redirect('/login'));
const courseRoutes = require('./routes/courses');
app.use('/courses', courseRoutes);
const enrollmentRoutes = require('./routes/enrollments');
app.use('/enrollments', enrollmentRoutes);
const attendanceRoutes = require('./routes/attendance');
app.use('/attendance', attendanceRoutes);

// const attendanceRoutes = require('./routes/attendanceRoutes');
// app.use('/attendance', attendanceRoutes);
const gradeRoutes = require('./routes/grades');
app.use('/grades', gradeRoutes);
const dashboardRoutes = require('./routes/dashboard');
app.use('/dashboard', dashboardRoutes);
const studentRoutes = require('./routes/student');
app.use('/student', studentRoutes);
const adminRoutes = require('./routes/admin');
app.use('/admin', adminRoutes);
const facultyRoutes = require('./routes/faculty');
app.use('/faculty', facultyRoutes);

// CSRF error handler
app.use((err, req, res, next) => {
  if (err.code === 'EBADCSRFTOKEN') {
    // CSRF token errors
    res.status(403).send('Session expired or invalid. Please refresh the page and try again.');
  } else {
    next(err);
  }
});

// General error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).send('Something went wrong!');
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running at http://localhost:${process.env.PORT || 3000}`);
});