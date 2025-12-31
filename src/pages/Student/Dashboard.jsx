import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      <div className="w-64 bg-purple-700 text-white p-6 min-h-screen">
        <h2 className="text-xl font-bold mb-6">Student Menu</h2>
        <ul className="space-y-4">
          <li><Link to="/student/dashboard" className="hover:underline">Dashboard</Link></li>
          <li><Link to="/student/browse-courses" className="hover:underline">Browse Courses</Link></li>
          <li><Link to="/student/enrolled-courses" className="hover:underline">My Courses</Link></li>
        </ul>
      </div>

      <div className="flex-1 p-6 bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Student Dashboard</h1>
        <p>Welcome! Browse courses and track your progress here.</p>
      </div>
    </div>
  );
}
