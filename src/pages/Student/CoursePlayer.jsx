import React from "react";
import { useParams } from "react-router-dom";

export default function CoursePlayer() {
  const { id } = useParams();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Course Player - Course ID: {id}</h2>
      <video controls className="w-full rounded shadow">
        <source src={`https://www.w3schools.com/html/mov_bbb.mp4`} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
