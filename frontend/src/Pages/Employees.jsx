import React from "react";

export default function Employees() {
  const employees = [
    { id: 1, name: "Rahul", email: "rahul@example.com", role: "Faculty" },
    { id: 2, name: "Sneha", email: "sneha@example.com", role: "Admin" },
    { id: 3, name: "Amit", email: "amit@example.com", role: "Support" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">👨‍💼 Employees</h1>
      <table className="w-full border border-gray-300 shadow rounded-lg bg-white">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-3 border">ID</th>
            <th className="p-3 border">Name</th>
            <th className="p-3 border">Email</th>
            <th className="p-3 border">Role</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id} className="hover:bg-gray-100">
              <td className="p-3 border">{emp.id}</td>
              <td className="p-3 border">{emp.name}</td>
              <td className="p-3 border">{emp.email}</td>
              <td className="p-3 border">{emp.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
