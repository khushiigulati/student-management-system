const db = require("./db");

exports.getAll = () => {
  return db.query(`
    SELECT c.*, u.name AS faculty_name 
    FROM courses c 
    LEFT JOIN users u ON c.faculty_id = u.id
  `);
};

exports.getById = (id) => {
  return db.query("SELECT * FROM courses WHERE course_id = ?", [id]);
};

exports.create = (data) => {
  const { name, code, semester, credits, faculty_id } = data;
  // Convert empty string to null for foreign key
  const facultyIdValue = faculty_id && faculty_id !== "" ? faculty_id : null;
  return db.query(
    "INSERT INTO courses (name, code, semester, credits, faculty_id) VALUES (?, ?, ?, ?, ?)",
    [name, code, semester, credits, facultyIdValue]
  );
};

exports.update = (id, data) => {
  const { name, code, semester, credits, faculty_id } = data;
  // Convert empty string to null for foreign key
  const facultyIdValue = faculty_id && faculty_id !== "" ? faculty_id : null;
  return db.query(
    "UPDATE courses SET name=?, code=?, semester=?, credits=?, faculty_id=? WHERE course_id=?",
    [name, code, semester, credits, facultyIdValue, id]
  );
};

exports.remove = (id) => {
  return db.query("DELETE FROM courses WHERE course_id = ?", [id]);
};

exports.getFacultyList = () => {
  return db.query("SELECT id, name FROM users WHERE role = 'faculty'");
};
