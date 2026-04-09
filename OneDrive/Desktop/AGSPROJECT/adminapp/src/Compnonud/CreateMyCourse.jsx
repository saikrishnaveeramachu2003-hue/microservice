import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import{toast} from "react-toastify";
import API from "../Apis";


export default function CreateMyCourse() {
  const [course, setCourse] = useState({
    coursename: "",
    category: "",
    courserating: "",
    startdate: "",
    info: "",
    path: "",
    courseimage: ""
  });

  const navigate = useNavigate();

  function updateCourse(e) {
    const { name, value } = e.target;
    setCourse({
      ...course,
      [name]: value,
    });
  }

  function save(e) {
    e.preventDefault();
    axios
      .post(`${API}/mycourse`, course)
      .then((response) => {
        toast.success("Course Added Successfully!");
        navigate("/");
      })
      .catch((error) => {
        console.error(error);
        toast.error("Error while adding course");
      });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-sm mx-auto">
        <div className="bg-white rounded-xl shadow-xl overflow-hidden">
          {/* Compact Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-4 text-white">
            <h3 className="text-xl font-bold text-center">Add New Course</h3>
          </div>

          {/* Compact Body */}
          <div className="p-6">
            <form onSubmit={save} className="space-y-4">
              {/* Compact Inputs - Smaller padding */}
              <input
                type="text"
                name="coursename"
                placeholder="Course Name"
                value={course.coursename}
                onChange={updateCourse}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
              
              <input
                type="text"
                name="category"
                placeholder="Category"
                value={course.category}
                onChange={updateCourse}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
              
              <input
                type="number"
                step="0.1"
                name="courserating"
                placeholder="Rating (4.5)"
                value={course.courserating}
                onChange={updateCourse}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
              
              <input
                type="date"
                name="startdate"
                value={course.startdate}
                onChange={updateCourse}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
              
              <input
                type="textarea"
                name="info"
                placeholder="info"
                value={course.info}
                onChange={updateCourse}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
              
              <input
                type="text"
                name="path"
                placeholder="path"
                value={course.path}
                onChange={updateCourse}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
              
              <input
                type="text"
                name="courseimage"
                placeholder="Image URL"
                value={course.courseimage}
                onChange={updateCourse}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />

              {/* Compact Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium text-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-200 transition-all"
                >
                  Add Course
                </button>

                <Link
                  to="/"
                  className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg font-medium text-sm hover:bg-gray-600 focus:ring-2 focus:ring-gray-200 transition-all text-center flex items-center justify-center"
                >
                  Back
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}