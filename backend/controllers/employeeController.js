const db = require("../config/db");

exports.getEmployees = (req, res) => {
  const sql = "SELECT * FROM employees ORDER BY id DESC";
  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching employees", error: err });
    }
    res.json(result);
  });
};

exports.createEmployee = (req, res) => {
  const { name, email, position, department, status } = req.body;

  if (!name || !email || !position || !department || !status) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql =
    "INSERT INTO employees (name, email, position, department, status) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, email, position, department, status], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error creating employee", error: err });
    }
    res.status(201).json({ message: "Employee added successfully", id: result.insertId });
  });
};

exports.updateEmployee = (req, res) => {
  const { id } = req.params;
  const { name, email, position, department, status } = req.body;

  const sql =
    "UPDATE employees SET name=?, email=?, position=?, department=?, status=? WHERE id=?";
  db.query(sql, [name, email, position, department, status, id], (err) => {
    if (err) {
      return res.status(500).json({ message: "Error updating employee", error: err });
    }
    res.json({ message: "Employee updated successfully" });
  });
};

exports.deleteEmployee = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM employees WHERE id = ?";
  db.query(sql, [id], (err) => {
    if (err) {
      return res.status(500).json({ message: "Error deleting employee", error: err });
    }
    res.json({ message: "Employee deleted successfully" });
  });
};