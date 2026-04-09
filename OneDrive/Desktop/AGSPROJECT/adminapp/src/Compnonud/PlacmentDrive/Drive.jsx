import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as XLSX from "xlsx";
import API from "../../Apis";  

export default function Drive() {
  const [placements, setPlacements] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const rowsPerPage = 5;
  const navigate = useNavigate();

  useEffect(() => {
    getPlacements();
  }, []);

  const getPlacements = () => {
    axios
      .get(`${API}/placementregister`)
      .then((res) => setPlacements(res.data))
      .catch(() => toast.error("Records not found"));
  };

  const deletePlacement = (companyname) => {
    if (!window.confirm("Are you sure you want to delete this drive?")) return;

    axios
      .delete(
        `${API}/placementregister/${encodeURIComponent(companyname)}`
      )
      .then(() => {
        toast.success("Deleted successfully");
        getPlacements();
      })
      .catch(() => toast.error("Delete failed"));
  };

  const filtered = placements.filter((p) =>
    Object.values(p).join(" ").toLowerCase().includes(search.toLowerCase())
  );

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

  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  const currentRows = sorted.slice(firstIndex, lastIndex);
  const totalPages = Math.max(1, Math.ceil(sorted.length / rowsPerPage));

  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(sorted);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Drives");
    XLSX.writeFile(wb, "placement_drives.xlsx");
  };

  return (
    <main className="mt-[120px] ml-[250px] flex justify-center">
  <div className="w-full max-w-5xl px-4">
    <div className="w-full bg-white shadow-lg rounded-lg border mt-4">

          {/* Header */}
          <div className="flex flex-wrap gap-3 justify-between items-center p-4 border-b">
            <button
              onClick={() => navigate("/home")}
              className="px-4 py-2 rounded-full bg-gray-600 text-white
                         hover:bg-gray-700 transition"
            >
              ⬅ Back
            </button>

            <h1 className="text-lg font-semibold text-gray-700">
              Placement Drives
            </h1>

            <div className="flex gap-3">
              <input
                type="text"
                placeholder="🔍 Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border px-3 py-1.5 rounded-lg text-sm focus:ring-2 focus:ring-blue-400"
              />

              <button
                onClick={exportExcel}
                className="px-4 py-2 text-sm text-green-700 border border-green-600 rounded
                           hover:bg-green-600 hover:text-white transition"
              >
                📥 Export
              </button>

              <Link
                to="../addDrive"
                className="px-4 py-2 text-sm text-white rounded
                           bg-gradient-to-r from-blue-500 to-indigo-600
                           hover:scale-105 transition shadow"
              >
                ➕ Add Drive
              </Link>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead className="bg-gradient-to-r from-blue-600 to-indigo-700">
                <tr>
                  {[
                    ["companyname", "Company"],
                    ["educationalqualification", "Qualification"],
                    ["yearofpassout", "Year"],
                    ["skillset", "Skills"],
                    ["salary", "Salary"],
                    ["bond", "Bond"],
                  ].map(([key, label]) => (
                    <th
                      key={key}
                      onClick={() => requestSort(key)}
                      className="px-4 py-3 text-white text-sm cursor-pointer"
                    >
                      {label} ⬍
                    </th>
                  ))}
                  
                  <th className="px-4 py-3 text-white text-sm">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {currentRows.map((p) => (
                  <tr key={p.companyname} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{p.companyname}</td>
                    <td className="px-4 py-3">{p.educationalqualification}</td>
                    <td className="px-4 py-3">{p.yearofpassout}</td>
                    <td className="px-4 py-3">{p.skillset}</td>
                    <td className="px-4 py-3">{p.salary}</td>
                    <td className="px-4 py-3">{p.bond}</td>
                    
                   
                    <td className="px-4 py-3 space-x-2">
                      <Link
                        to={`../updateDrive/${encodeURIComponent(
                          p.companyname
                        )}`}
                        className="px-3 py-1 text-sm text-yellow-600 border border-yellow-600 rounded hover:bg-yellow-600 hover:text-white"
                      >
                        Update
                      </Link>
                      <button
                        onClick={() => deletePlacement(p.companyname)}
                        className="px-3 py-1 text-sm text-red-600 border border-red-600 rounded hover:bg-red-600 hover:text-white"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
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