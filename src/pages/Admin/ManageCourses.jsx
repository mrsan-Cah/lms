import React, { useState, useEffect } from "react";

const dummyCourses = [
  { id: 1, title: "React Basics", instructor: "Jane Smith", enrolled: 25 },
  { id: 2, title: "Node.js for Beginners", instructor: "John Doe", enrolled: 30 },
  { id: 3, title: "Python Advanced", instructor: "Jane Smith", enrolled: 15 },
];

export default function ManageCourses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // Fetch courses from API later
    setCourses(dummyCourses);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      setCourses(courses.filter(course => course.id !== id));
    }
  };

  return (
    <div className="flex min-h-screen">
      <div className="w-64 bg-blue-700 text-white p-6 min-h-screen">
        <h2 className="text-xl font-bold mb-6">Admin Menu</h2>
        <ul className="space-y-4">
          <li><a href="/admin/dashboard" className="hover:underline">Dashboard</a></li>
          <li><a href="/admin/manage-users" className="hover:underline">Manage Users</a></li>
          <li><a href="/admin/manage-courses" className="hover:underline">Manage Courses</a></li>
        </ul>
      </div>

      <div className="flex-1 p-6 bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Manage Courses</h1>
        <table className="w-full bg-white rounded shadow">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Instructor</th>
              <th className="p-3 text-left">Enrolled</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(course => (
              <tr key={course.id} className="border-b">
                <td className="p-3">{course.title}</td>
                <td className="p-3">{course.instructor}</td>
                <td className="p-3">{course.enrolled}</td>
                <td className="p-3 space-x-2">
                  <button className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
                  <button 
                    onClick={() => handleDelete(course.id)} 
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
