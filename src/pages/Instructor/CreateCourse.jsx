import React, { useState } from "react";

export default function CreateCourse() {
  const [form, setForm] = useState({ title: "", description: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Course created:", form);
    alert("Course created successfully!");
    setForm({ title: "", description: "" });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Create New Course</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Course Title"
          className="w-full p-2 border rounded"
          required
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Course Description"
          className="w-full p-2 border rounded"
          required
        />
        <button type="submit" className="bg-green-600 text-white p-2 rounded w-full">
          Create Course
        </button>
      </form>
    </div>
  );
}
