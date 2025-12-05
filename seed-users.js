// Run this script to insert default users into the database
// Usage: node seed-users.js

const bcrypt = require('bcryptjs');
const db = require('./models/db');

async function seedUsers() {
  try {
    const password = 'password123';
    const hashedPassword = await bcrypt.hash(password, 10);

    const users = [
      { name: 'Admin User', email: 'admin@sis.edu', role: 'admin' },
      { name: 'Dr. John Smith', email: 'john.smith@sis.edu', role: 'faculty' },
      { name: 'Dr. Sarah Johnson', email: 'sarah.johnson@sis.edu', role: 'faculty' },
      { name: 'Test Student', email: 'student@sis.edu', role: 'student' }
    ];

    for (const user of users) {
      try {
        await db.query(
          'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
          [user.name, user.email, hashedPassword, user.role]
        );
        console.log(`✓ Created ${user.role}: ${user.name} (${user.email})`);
      } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          console.log(`- Skipped ${user.email} (already exists)`);
        } else {
          console.error(`✗ Error creating ${user.email}:`, err.message);
        }
      }
    }

    console.log('\n✓ Seeding complete!');
    console.log('Default password for all users: password123');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding users:', err);
    process.exit(1);
  }
}

seedUsers();
