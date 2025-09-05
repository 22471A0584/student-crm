import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", course: "" });

  // Fetch students
  useEffect(() => {
    axios.get("http://localhost:5000/students")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, []);

  // Handle delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      await axios.delete(`http://localhost:5000/students/${id}`);
      setStudents(students.filter(s => s.id !== id));
    }
  };

  // Handle edit click
  const handleEdit = (student) => {
    setEditingId(student.id);
    setFormData({ name: student.name, email: student.email, course: student.course });
  };

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Save updated student
  const handleSave = async (id) => {
    const res = await axios.put(`http://localhost:5000/students/${id}`, formData);
    setStudents(students.map(s => (s.id === id ? res.data : s)));
    setEditingId(null);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">🎓 Students</h2>

      <table className="w-full border border-gray-300 rounded-lg">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Course</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id} className="text-center">
              <td className="p-2 border">{student.id}</td>

              {/* If editing show input fields, else show text */}
              <td className="p-2 border">
                {editingId === student.id ? (
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="border px-2 py-1 rounded"
                  />
                ) : (
                  student.name
                )}
              </td>

              <td className="p-2 border">
                {editingId === student.id ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="border px-2 py-1 rounded"
                  />
                ) : (
                  student.email
                )}
              </td>

              <td className="p-2 border">
                {editingId === student.id ? (
                  <input
                    type="text"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="border px-2 py-1 rounded"
                  />
                ) : (
                  student.course
                )}
              </td>

              <td className="p-2 border">
                {editingId === student.id ? (
                  <>
                    <button
                      onClick={() => handleSave(student.id)}
                      className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-gray-400 text-white px-3 py-1 rounded"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleEdit(student)}
                      className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(student.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
