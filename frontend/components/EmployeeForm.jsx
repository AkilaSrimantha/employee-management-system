"use client";

import { useState } from "react";

export default function EmployeeForm({ onAddEmployee }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    position: "",
    department: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddEmployee(form);
    setForm({
      name: "",
      email: "",
      position: "",
      department: "",
      status: "Active",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-2 mb-6">
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="border p-3 rounded-lg" required />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="border p-3 rounded-lg" required />
      <input name="position" placeholder="Position" value={form.position} onChange={handleChange} className="border p-3 rounded-lg" required />
      <input name="department" placeholder="Department" value={form.department} onChange={handleChange} className="border p-3 rounded-lg" required />
      <select name="status" value={form.status} onChange={handleChange} className="border p-3 rounded-lg">
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>
      <button type="submit" className="bg-black text-white rounded-lg p-3">
        Add Employee
      </button>
    </form>
  );
}