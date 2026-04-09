import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../../Apis";
export default function Slide() {
  const [slides, setSlides] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const rowsPerPage = 5;

  useEffect(() => {
    getSlides();
  }, []);

  const getSlides = () => {
    axios
      .get(`${API}/slider`)
      .then((res) => setSlides(res.data))
      .catch(() => toast.error("Slides not found"));
  };

  const deleteSlide = (id) => {
    if (!window.confirm("Are you sure you want to delete this slide?")) return;

    axios
      .delete(`${API}/slider/${id}`)
      .then(() => {
        toast.success("Slide deleted successfully");
        getSlides();
      })
      .catch(() => toast.error("Delete failed"));
  };

  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  const currentRows = slides.slice(firstIndex, lastIndex);
  const totalPages = Math.max(1, Math.ceil(slides.length / rowsPerPage));

  return (
  <main className="mt-[120px] ml-[250px] flex justify-center">
  <div className="w-full max-w-5xl px-4">
    <div className="w-full bg-white shadow-lg rounded-lg border mt-4">

          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b">

            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate("/home")}
                className="px-4 py-2 text-sm font-semibold rounded-full
                           bg-gray-600 text-white hover:bg-gray-700 transition"
              >
                ⬅ Back
              </button>

              <h1 className="text-lg font-semibold text-gray-700">
                Slider Images
              </h1>
            </div>

            <Link
              to="/Slideimage"
              className="relative inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold
                         text-white rounded-full bg-gradient-to-r from-pink-500 to-purple-600
                         shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <span className="absolute inset-0 rounded-full bg-white/10 blur-sm"></span>
              <span className="relative">➕ Add Slide</span>
            </Link>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-600 to-indigo-700 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 text-white text-sm">S.No</th>
                  <th className="px-4 py-3 text-white text-sm">Preview</th>
                  <th className="px-4 py-3 text-white text-sm">Image Name</th>
                  <th className="px-4 py-3 text-white text-sm">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {currentRows.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-6 text-gray-500">
                      No slide records found
                    </td>
                  </tr>
                ) : (
                  currentRows.map((s, index) => (
                    <tr key={s.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">
                        {firstIndex + index + 1}
                      </td>

                      <td className="px-4 py-3">
                        <img
                          src={`${API}/slider/image/${s.image}`}
                          alt="slide"
                          className="w-24 h-14 object-cover rounded-lg mx-auto
                                     transition-transform duration-300
                                     hover:scale-125 cursor-pointer shadow"
                        />
                      </td>

                      <td className="px-4 py-3 text-sm text-gray-600">
                        {s.image}
                      </td>

                      <td className="px-4 py-3">
                        <button
                          onClick={() => deleteSlide(s.id)}
                          className="relative inline-flex items-center px-4 py-1.5 text-xs font-semibold
                                     text-white rounded-full bg-gradient-to-r from-red-500 to-rose-600
                                     shadow hover:shadow-lg hover:scale-105 transition-all duration-300"
                        >
                          <span className="absolute inset-0 rounded-full bg-white/10 blur-sm"></span>
                          <span className="relative">🗑 Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-4 py-4 border-t">
            <button
              onClick={() => setCurrentPage((p) => p - 1)}
              disabled={currentPage === 1}
              className={`px-4 py-1 rounded border ${
                currentPage === 1
                  ? "text-gray-400 cursor-not-allowed"
                  : "hover:bg-gray-100"
              }`}
            >
              Previous
            </button>

            <span className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage((p) => p + 1)}
              disabled={currentPage === totalPages}
              className={`px-4 py-1 rounded border ${
                currentPage === totalPages
                  ? "text-gray-400 cursor-not-allowed"
                  : "hover:bg-gray-100"
              }`}
            >
              Next
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}