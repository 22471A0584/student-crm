import React from "react";
import { Users, Briefcase, BookOpen } from "lucide-react"; // ✅ icons

export default function Dashboard() {
  return (
    <div>
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6">📊 Dashboard</h1>

      {/* Welcome Section */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-700">
          Welcome, Admin 👋
        </h2>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Students */}
        <div className="bg-blue-500 text-white rounded-2xl shadow p-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg">Total Students</h3>
            <p className="text-3xl font-bold">120</p>
          </div>
          <Users size={40} />
        </div>

        {/* Employees */}
        <div className="bg-green-500 text-white rounded-2xl shadow p-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg">Total Employees</h3>
            <p className="text-3xl font-bold">25</p>
          </div>
          <Briefcase size={40} />
        </div>

        {/* Courses */}
        <div className="bg-purple-500 text-white rounded-2xl shadow p-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg">Courses Offered</h3>
            <p className="text-3xl font-bold">8</p>
          </div>
          <BookOpen size={40} />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4">📌 Recent Activity</h3>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-center">
            <span className="mr-2">✅</span>
            <span>
              Student <b>Poojitha</b> registered for <b>React Course</b>
            </span>
          </li>
          <li className="flex items-center">
            <span className="mr-2">👨‍💼</span>
            <span>
              New employee <b>Rahul</b> joined as Faculty
            </span>
          </li>
          <li className="flex items-center">
            <span className="mr-2">📚</span>
            <span>
              Added new course <b>Data Science Basics</b>
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
