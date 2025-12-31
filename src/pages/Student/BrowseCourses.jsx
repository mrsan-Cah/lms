import React from "react";

const courses = [
  { id: 1, title: "React Basics" },
  { id: 2, title: "Node.js for Beginners" },
  { id: 3, title: "Python Advanced" },
];

export default function BrowseCourses() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Browse Courses</h2>
      <div className="grid grid-cols-3 gap-4">
        {courses.map(course => (
          <div key={course.id} className="p-4 bg-white rounded shadow">
            <h3 className="font-semibold">{course.title}</h3>
            <button className="mt-2 bg-purple-600 text-white p-1 rounded">
              Enroll
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
