const db = require('./db');

exports.getAll = () => {
  return db.query('SELECT * FROM students');
};

exports.getById = (id) => {
  return db.query('SELECT * FROM students WHERE student_id = ?', [id]);
};

exports.create = (data) => {
  const { name, dob, email, contact_number, address } = data;
  return db.query(
    'INSERT INTO students (name, dob, email, contact_number, address) VALUES (?, ?, ?, ?, ?)',
    [name, dob, email, contact_number, address]
  );
};

exports.update = (id, data) => {
  const { name, dob, email, contact_number, address } = data;
  return db.query(
    'UPDATE students SET name=?, dob=?, email=?, contact_number=?, address=? WHERE student_id=?',
    [name, dob, email, contact_number, address, id]
  );
};

exports.remove = (id) => {
  return db.query('DELETE FROM students WHERE student_id = ?', [id]);
};