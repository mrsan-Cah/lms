import React, { useState, useEffect } from "react";

const dummyUsers = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "student" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "instructor" },
  { id: 3, name: "Admin User", email: "admin@example.com", role: "admin" },
];

export default function ManageUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Fetch users from API later
    setUsers(dummyUsers);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter(user => user.id !== id));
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
        <h1 className="text-3xl font-bold mb-6">Manage Users</h1>
        <table className="w-full bg-white rounded shadow">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-b">
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.role}</td>
                <td className="p-3 space-x-2">
                  <button className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
                  <button 
                    onClick={() => handleDelete(user.id)} 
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
