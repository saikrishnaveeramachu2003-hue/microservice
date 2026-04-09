import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../../Apis";
export default function AddOffline() {

  // Course dropdown list
  const courseList = [
    "Python Full Stack with AI",
    "Java Full Stack with AI",
    "Data Science with Gen AI",
    "Data Analytics",
    "UI Full Stack",
    ".Net Core Full Stack",
    "Python with AI Integration",
    "Java with DSA",
    "Advanced Java with Spring Boot",
    "React JS",
    "Tally Prime",
    "MS Office",
    "DotNET Full Stack",
    "Java Full Stack",
    "Python Full Stack",
    "UI Full Stack with React",
    "Front End Development with React",
    "Software Testing (Manual & Automation)",
    "AWS, Azure & DevOps"
  ];

  const [offline, setOffline] = useState({
    category: "",
    courseName: "",
    date: "",
    time: "",
    facultyname: ""
  });

  // 12-hour time states
  const [hour, setHour] = useState("");
  const [minute, setMinute] = useState("00");
  const [ampm, setAmpm] = useState("AM");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setOffline({ ...offline, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!hour) {
      toast.error("Please select time");
      return;
    }

    const formattedTime = `${hour}:${minute} ${ampm}`;

    axios.post(`${API}/offline`, {
      ...offline,
      time: formattedTime
    })
      .then(() => {
        toast.success("Course added successfully");
        navigate("/off&online");
      })
      .catch(() => toast.error("Add failed"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-6">

        <h2 className="text-xl font-semibold text-center text-gray-700 mb-6">
          Add Offline / Online Course
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Category
            </label>
            <select
              name="category"
              value={offline.category}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-3 py-2"
            >
              <option value="">Select Category</option>
              <option value="offline">Offline</option>
              <option value="online">Online</option>
            </select>
          </div>

          {/* Course Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Course Name
            </label>
            <select
              name="courseName"
              value={offline.courseName}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-3 py-2"
            >
              <option value="">Select Course</option>
              {courseList.map((course, index) => (
                <option key={index} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={offline.date}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Time - 12 Hour Format */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Time (12 Hour)
            </label>

            <div className="flex gap-2">

              {/* Hour */}
              <select
                value={hour}
                onChange={(e) => setHour(e.target.value)}
                required
                className="w-1/3 border rounded-md px-3 py-2"
              >
                <option value="">HH</option>
                {[...Array(12)].map((_, i) => {
                  const h = i + 1;
                  return (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  );
                })}
              </select>

              {/* Minute */}
              <select
                value={minute}
                onChange={(e) => setMinute(e.target.value)}
                className="w-1/3 border rounded-md px-3 py-2"
              >
                <option value="00">00</option>
                <option value="15">15</option>
                <option value="30">30</option>
                <option value="45">45</option>
              </select>

              {/* AM / PM */}
              <select
                value={ampm}
                onChange={(e) => setAmpm(e.target.value)}
                className="w-1/3 border rounded-md px-3 py-2"
              >
                <option value="AM">AM</option>
                <option value="PM">PM</option>
              </select>

            </div>

            {/* Preview */}
            {hour && (
              <p className="text-sm text-gray-500 mt-1">
                Selected: {hour}:{minute} {ampm}
              </p>
            )}
          </div>

          {/* Faculty */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Faculty Name / Online Link
            </label>
            <input
              type="text"
              name="facultyname"
              value={offline.facultyname}
              onChange={handleChange}
              required
              placeholder="Enter faculty name or link"
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={() => navigate("/off&online")}
              className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Submit
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}