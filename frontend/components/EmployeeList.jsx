"use client";

export default function EmployeeList({ employees, onDelete }) {
  return (
    <div className="grid gap-4">
      {employees.map((employee) => (
        <div key={employee.id} className="border rounded-xl p-4 shadow-sm bg-white">
          <h2 className="text-xl font-semibold">{employee.name}</h2>
          <p>Email: {employee.email}</p>
          <p>Position: {employee.position}</p>
          <p>Department: {employee.department}</p>
          <p>Status: {employee.status}</p>
          <button
            onClick={() => onDelete(employee.id)}
            className="mt-3 bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}