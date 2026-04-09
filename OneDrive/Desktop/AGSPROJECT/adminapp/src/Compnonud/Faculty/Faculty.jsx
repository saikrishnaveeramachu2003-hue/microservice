import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../../Apis";

export default function FacultyList() {
  const [faculty, setFaculty] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const rowsPerPage = 5;

  useEffect(() => {
    getFaculty();
  }, []);

  const getFaculty = () => {
    axios
      .get(`${API}/faculty`)
      .then((res) => setFaculty(res.data))
      .catch(() => toast.error("Faculty records not found"));
  };

  const deleteFaculty = (id) => {
    if (!window.confirm("Are you sure you want to delete this faculty?")) return;

  
      axios
      .delete(`${API}/faculty/${id}`)
      .then(() => {
        toast.success("Faculty deleted successfully");
        getFaculty();
      })
      .catch(() => toast.error("Delete failed"));
  };

  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  const currentRows = faculty.slice(firstIndex, lastIndex);
  const totalPages = Math.max(1, Math.ceil(faculty.length / rowsPerPage));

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
                           bg-gradient-to-r from-gray-500 to-gray-700 text-white
                           shadow hover:scale-105 transition-all duration-300"
              >
                ⬅ Back
              </button>

              <h1 className="text-lg font-semibold text-gray-700">
                Faculty Details
              </h1>
            </div>

            <Link
              to="/addFaculty"
              className="relative inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold
                         text-white rounded-full bg-gradient-to-r from-blue-500 to-indigo-600
                         shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <span className="absolute inset-0 rounded-full bg-white/10 blur-sm"></span>
              <span className="relative">➕ Add Faculty</span>
            </Link>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead className="bg-blue-600 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 text-white text-sm">S.No</th>
                  <th className="px-4 py-3 text-white text-sm">Name</th>
                  <th className="px-4 py-3 text-white text-sm">Role</th>
                  <th className="px-4 py-3 text-white text-sm">Action</th>
                  <th className="px-4 py-3 text-white text-sm">Image</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {currentRows.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-6 text-gray-500">
                      No faculty records found
                    </td>
                  </tr>
                ) : (
                  currentRows.map((f, index) => (
                    <tr key={f.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">
                        {firstIndex + index + 1}
                      </td>
                      <td className="px-4 py-3">{f.name}</td>
                      <td className="px-4 py-3">{f.role}</td>

                      <td className="px-4 py-3 space-x-2">
                        <Link
                          to={`/facultyedit/${f.id}`}
                          className="relative inline-flex items-center px-4 py-1.5 text-xs font-semibold
                                     text-white rounded-full bg-gradient-to-r from-green-500 to-emerald-600
                                     shadow hover:shadow-lg hover:scale-105 transition-all duration-300"
                        >
                          <span className="absolute inset-0 rounded-full bg-white/10 blur-sm"></span>
                          <span className="relative">✏️ Update</span>
                        </Link>

                        <button
                          onClick={() => deleteFaculty(f.id)}
                          className="relative inline-flex items-center px-4 py-1.5 text-xs font-semibold
                                     text-white rounded-full bg-gradient-to-r from-red-500 to-rose-600
                                     shadow hover:shadow-lg hover:scale-105 transition-all duration-300"
                        >
                          <span className="absolute inset-0 rounded-full bg-white/10 blur-sm"></span>
                          <span className="relative">🗑 Delete</span>
                        </button>
                      </td>

                      <td className="px-4 py-3">
                        {f.image && (
                          <img
                            src={`${API}/faculty/image/${f.image}`}
                            alt={f.name}
                            className="w-12 h-12 object-cover rounded
                                       transition-transform duration-300
                                       hover:scale-125 cursor-pointer"
                          />
                        )}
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