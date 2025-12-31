import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      <div className="w-64 bg-green-700 text-white p-6 min-h-screen">
        <h2 className="text-xl font-bold mb-6">Instructor Menu</h2>
        <ul className="space-y-4">
          <li><Link to="/instructor/dashboard" className="hover:underline">Dashboard</Link></li>
          <li><Link to="/instructor/create-course" className="hover:underline">Create Course</Link></li>
          <li><Link to="/instructor/my-courses" className="hover:underline">My Courses</Link></li>
        </ul>
      </div>

      <div className="flex-1 p-6 bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Instructor Dashboard</h1>
        <p>Welcome! Here you can create new courses and manage existing ones.</p>
      </div>
    </div>
  );
}
