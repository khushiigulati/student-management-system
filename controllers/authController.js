// const db = require('../models/db');
// const bcrypt = require('bcryptjs');

// exports.showLogin = (req, res) => {
//   res.render('auth/login', { error: null });
// };

// exports.login = async (req, res) => {
//   const { email, password } = req.body;
//   const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
//   if (rows.length === 0) return res.render('auth/login', { error: 'Invalid email or password' });

//   const user = rows[0];
//   const match = await bcrypt.compare(password, user.password);
//   if (!match) return res.render('auth/login', { error: 'Invalid email or password' });

//   req.session.user = { id: user.id, name: user.name, role: user.role };
//   res.redirect(`/${user.role}/dashboard`);
// };

// exports.showRegister = (req, res) => {
//   res.render('auth/register', { error: null });
// };

// exports.register = async (req, res) => {
//   const { name, email, password, role } = req.body;
//   const hashed = await bcrypt.hash(password, 10);
//   await db.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', [name, email, hashed, role]);
//   res.redirect('/login');
// };

// exports.logout = (req, res) => {
//   req.session.destroy(() => res.redirect('/login'));
// };


const db = require('../models/db');
const bcrypt = require('bcryptjs');

// Show login form
exports.showLogin = (req, res) => {
  res.render('auth/login', { error: null });
};

// Handle login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.render('auth/login', { error: 'Invalid email or password' });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.render('auth/login', { error: 'Invalid email or password' });
    }

    // Set session
    req.session.user = {
      id: user.id,
      name: user.name,
      role: user.role.toLowerCase() // normalize role
    };

    // Redirect based on role
    switch (user.role) {
      case 'admin':
        return res.redirect('/admin/dashboard');
      case 'faculty':
        return res.redirect('/faculty/dashboard');
      case 'student':
        return res.redirect('/student/dashboard');
      default:
        // console.log('Session user:', req.session.user);
        return res.status(403).send('Unknown role');
    }
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).render('auth/login', { error: 'Server error. Please try again.' });
  }
};

// Show registration form
exports.showRegister = (req, res) => {
  res.render('auth/register', { error: null });
};

// Handle registration
exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // Check if email already exists
    const [existing] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.render('auth/register', { error: 'Email already registered' });
    }

    const hashed = await bcrypt.hash(password, 10);
    await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashed, role]
    );

    res.redirect('/login');
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).render('auth/register', { error: 'Server error. Please try again.' });
  }
};

// Handle logout
exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
};