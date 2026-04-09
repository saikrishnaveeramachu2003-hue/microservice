import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../../Apis";

export default function OffOnlineList() {
  const [offlineList, setOfflineList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const rowsPerPage = 5;

  useEffect(() => {
    getOfflineList();
  }, []);

  function getOfflineList() {
    axios
      .get(`${API}/offline`)
      .then((res) => setOfflineList(res.data))
      .catch(() => toast.error("Record not found"));
  }

  const deleteOffline = (sno) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    axios
      .delete(`${API}/offline/${sno}`)
      .then(() => {
        toast.success("Deleted successfully");
        getOfflineList();
      })
      .catch(() => toast.error("Delete failed"));
  };

  // 🔍 Search
  const filtered = offlineList.filter((o) =>
    Object.values(o).join(" ").toLowerCase().includes(search.toLowerCase())
  );

  // ⬍ Sorting
  const sorted = useMemo(() => {
    if (!sortConfig.key) return filtered;
    return [...filtered].sort((a, b) => {
      const aVal = a[sortConfig.key] ?? "";
      const bVal = b[sortConfig.key] ?? "";
      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filtered, sortConfig]);

  const requestSort = (key) => {
    let dir = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") dir = "desc";
    setSortConfig({ key, direction: dir });
  };

  // Pagination
  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  const currentRows = sorted.slice(firstIndex, lastIndex);
  const totalPages = Math.max(1, Math.ceil(sorted.length / rowsPerPage));

  return (
     <main className="mt-[120px] ml-[250px] flex justify-center">
  <div className="w-full max-w-5xl px-4">
    <div className="w-full bg-white shadow-lg rounded-lg border mt-4">

          {/* Header */}
          <div className="flex flex-wrap gap-3 justify-between items-center p-4 border-b">
            <h1 className="text-lg font-semibold text-gray-700">
              Offline / Online Course List
            </h1>

            <div className="flex gap-3 items-center">
              {/* 🔙 Back */}
              <Link
                to="/home"
                className="px-4 py-2 text-sm font-semibold text-gray-700 border border-gray-300 rounded-full
                           hover:bg-gray-100 transition shadow-sm"
              >
                ⬅ Back
              </Link>

              {/* 🔍 Search */}
              <input
                type="text"
                placeholder="🔍 Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border px-3 py-1.5 rounded-lg text-sm focus:ring-2 focus:ring-blue-400"
              />

              {/* ➕ Add */}
              <Link
                to="/AddOffOn"
                className="relative inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold
                           text-white rounded-full bg-gradient-to-r from-blue-500 to-indigo-600
                           shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <span className="absolute inset-0 rounded-full bg-white/10 blur-sm"></span>
                <span className="relative">➕ Add Course</span>
              </Link>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-600 to-indigo-700 sticky top-0 z-10">
                <tr>
                  {[
                    ["category", "Category"],
                    ["coursename", "Course"],
                    ["date", "Date"],
                    ["time", "Time"],
                    ["facultyname", "Faculty"],
                  ].map(([key, label]) => (
                    <th
                      key={key}
                      onClick={() => requestSort(key)}
                      className="px-4 py-3 text-white text-sm cursor-pointer select-none"
                    >
                      {label} ⬍
                    </th>
                  ))}
                  <th className="px-4 py-3 text-white text-sm">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {currentRows.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-6 text-gray-500">
                      No records found
                    </td>
                  </tr>
                ) : (
                  currentRows.map((o) => (
                    <tr key={o.sno} className="hover:bg-gray-50">
                      <td className="px-4 py-3">{o.category}</td>
                      <td className="px-4 py-3">{o.courseName}</td>
                      <td className="px-4 py-3">{o.date}</td>
                      <td className="px-4 py-3">{o.time}</td>
                      <td className="px-4 py-3">{o.facultyname}</td>
                      <td className="px-4 py-3 space-x-2">
                        <Link
                          to={`/updateOffOnline/${o.sno}`}
                          className="px-3 py-1 text-sm text-yellow-600 border border-yellow-600 rounded hover:bg-yellow-600 hover:text-white"
                        >
                          Update
                        </Link>
                        <button
                          onClick={() => deleteOffline(o.sno)}
                          className="px-3 py-1 text-sm text-red-600 border border-red-600 rounded hover:bg-red-600 hover:text-white"
                        >
                          Delete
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
              className="px-4 py-1 border rounded"
            >
              Previous
            </button>
            <span className="text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => p + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-1 border rounded"
            >
              Next
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}