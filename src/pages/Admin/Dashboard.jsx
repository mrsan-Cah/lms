import React from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import StatCard from "../../components/admin/StatCard";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 p-6 bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        <div className="grid grid-cols-3 gap-6">
          <StatCard title="Total Users" value="120" />
          <StatCard title="Courses" value="35" />
          <StatCard title="Active Instructors" value="10" />
        </div>
      </div>
    </div>
  );
}
