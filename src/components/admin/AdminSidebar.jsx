import React from "react";
import { Link } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <div className="w-64 bg-blue-700 text-white p-6 min-h-screen">
      <h2 className="text-xl font-bold mb-6">Admin Menu</h2>
      <ul className="space-y-4">
        <li><Link to="/admin/dashboard" className="hover:underline">Dashboard</Link></li>
        <li><Link to="/admin/manage-users" className="hover:underline">Manage Users</Link></li>
        <li><Link to="/admin/manage-courses" className="hover:underline">Manage Courses</Link></li>
      </ul>
    </div>
  );
}
