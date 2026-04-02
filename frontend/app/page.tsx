"use client";

import { useEffect, useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import {
  getEmployees,
  createEmployee,
  deleteEmployee,
} from "../services/api";

export default function Home() {
  const [employees, setEmployees] = useState([]);

  const loadEmployees = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleAddEmployee = async (employee:string) => {
    await createEmployee(employee);
    loadEmployees();
  };

  const handleDeleteEmployee = async (id:number) => {
    await deleteEmployee(id);
    loadEmployees();
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10">
    <div className="card w-full max-w-5xl p-8">
      <h1 className="text-4xl font-extrabold text-center mb-8 title-gradient">
        Employee Management System
      </h1>
  
      <EmployeeForm onAddEmployee={handleAddEmployee} />
      <EmployeeList employees={employees} onDelete={handleDeleteEmployee} />
    </div>
  </main>
  );
}