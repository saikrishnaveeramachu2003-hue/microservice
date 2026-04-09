import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../../Apis";

export default function Offline() {
  const [placement, setPlacement] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;
  const navigate = useNavigate();

  useEffect(() => {
    getPlacement();
  }, []);

  function getPlacement() {
    axios
      .get(`${API}/placement`)
      .then((res) => setPlacement(res.data))
      .catch(() => toast.error("Record not found"));
  }

  const deleteEmployee = (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    axios
      .delete(`${API}/placement/${id}`)
      .then(() => {
        toast.success("Deleted successfully");
        getPlacement();
      })
      .catch(() => toast.error("Delete failed"));
  };

  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  const currentRows = placement.slice(firstIndex, lastIndex);
  const totalPages = Math.max(1, Math.ceil(placement.length / rowsPerPage));

  return (
    <main className="mt-[120px] ml-[250px] flex justify-center">
  <div className="w-full max-w-5xl px-4">
    <div className="w-full bg-white shadow-lg rounded-lg border mt-4">

          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b">
            <button
              onClick={() => navigate("/home")}
              className="px-4 py-2 rounded-full bg-gray-600 text-white
                         hover:bg-gray-700 transition"
            >
              ⬅ Back
            </button>

            <h1 className="text-lg font-semibold text-gray-700">
              Placement Details
            </h1>

            <Link
              to="../addPlacement"
              className="relative inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold
                         text-white rounded-full bg-gradient-to-r from-blue-500 to-indigo-600
                         shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <span className="absolute inset-0 rounded-full bg-white/10 blur-sm"></span>
              <span className="relative">➕ Add Placement</span>
            </Link>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-600 to-indigo-700 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 text-white text-sm">S.No</th>
                  <th className="px-4 py-3 text-white text-sm">Roll No</th>
                  <th className="px-4 py-3 text-white text-sm">Name</th>
                  <th className="px-4 py-3 text-white text-sm">Role</th>
                  <th className="px-4 py-3 text-white text-sm">Company</th>
                  <th className="px-4 py-3 text-white text-sm">Action</th>
                  <th className="px-4 py-3 text-white text-sm">Image</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {currentRows.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-6 text-gray-500">
                      No placement records found
                    </td>
                  </tr>
                ) : (
                  currentRows.map((o, index) => (
                    <tr key={o.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">
                        {firstIndex + index + 1}
                      </td>
                      <td className="px-4 py-3">{o.rid}</td>
                      <td className="px-4 py-3">{o.name}</td>
                      <td className="px-4 py-3">{o.role}</td>
                      <td className="px-4 py-3">{o.company}</td>

                      <td className="px-4 py-3 space-x-2">
                        <Link
                          to={`../placementedit/${o.id}`}
                          className="px-3 py-1 text-sm text-blue-600 border border-blue-600 rounded
                                     hover:bg-blue-600 hover:text-white transition"
                        >
                          Update
                        </Link>

                        <button
                          onClick={() => deleteEmployee(o.id)}
                          className="px-3 py-1 text-sm text-red-600 border border-red-600 rounded
                                     hover:bg-red-600 hover:text-white transition"
                        >
                          Delete
                        </button>
                      </td>

                      <td className="px-4 py-3">
                        {o.simage && (
                          <img
                            src={`${API}/placement/image/${o.simage}`}
                            alt={o.name}
                            className="w-12 h-12 object-cover rounded shadow
                                       transition-transform duration-300
                                       hover:scale-150 cursor-pointer"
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