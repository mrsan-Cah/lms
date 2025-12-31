import React from "react";

const enrolledCourses = [
  { id: 1, title: "React Basics", progress: 50 },
  { id: 2, title: "Node.js for Beginners", progress: 20 },
];

export default function EnrolledCourses() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Courses</h2>
      <div className="space-y-4">
        {enrolledCourses.map(course => (
          <div key={course.id} className="p-4 bg-white rounded shadow">
            <h3 className="font-semibold">{course.title}</h3>
            <div className="w-full bg-gray-200 h-4 rounded mt-2">
              <div
                className="bg-purple-600 h-4 rounded"
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
