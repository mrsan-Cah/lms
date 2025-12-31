import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Home from "./pages/Home";

// Auth
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

// Admin Pages
import DashboardAdmin from "./pages/Admin/Dashboard";
import ManageUsers from "./pages/Admin/ManageUsers";
import ManageCourses from "./pages/Admin/ManageCourses";

// Instructor Pages
import DashboardInstructor from "./pages/Instructor/Dashboard";
import CreateCourse from "./pages/Instructor/CreateCourse";
import MyCourses from "./pages/Instructor/MyCourses";

// Student Pages
import DashboardStudent from "./pages/Student/Dashboard";
import BrowseCourses from "./pages/Student/BrowseCourses";
import EnrolledCourses from "./pages/Student/EnrolledCourses";
import CoursePlayer from "./pages/Student/CoursePlayer";

// Routes
import PrivateRoute from "./routes/PrivateRoute";
import AdminRoute from "./routes/AdminRoute";
import InstructorRoute from "./routes/InstructorRoute";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin */}
        <Route
          path="/admin/dashboard"
          element={<AdminRoute><DashboardAdmin /></AdminRoute>}
        />
        <Route
          path="/admin/manage-users"
          element={<AdminRoute><ManageUsers /></AdminRoute>}
        />
        <Route
          path="/admin/manage-courses"
          element={<AdminRoute><ManageCourses /></AdminRoute>}
        />

        {/* Instructor */}
        <Route
          path="/instructor/dashboard"
          element={<InstructorRoute><DashboardInstructor /></InstructorRoute>}
        />
        <Route
          path="/instructor/create-course"
          element={<InstructorRoute><CreateCourse /></InstructorRoute>}
        />
        <Route
          path="/instructor/my-courses"
          element={<InstructorRoute><MyCourses /></InstructorRoute>}
        />

        {/* Student */}
        <Route
          path="/student/dashboard"
          element={<PrivateRoute><DashboardStudent /></PrivateRoute>}
        />
        <Route
          path="/student/browse-courses"
          element={<PrivateRoute><BrowseCourses /></PrivateRoute>}
        />
        <Route
          path="/student/enrolled-courses"
          element={<PrivateRoute><EnrolledCourses /></PrivateRoute>}
        />
        <Route
          path="/student/course/:id"
          element={<PrivateRoute><CoursePlayer /></PrivateRoute>}
        />
      </Routes>
    </>
  );
}
