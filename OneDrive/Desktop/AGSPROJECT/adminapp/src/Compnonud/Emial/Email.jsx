import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import API from "../../Apis";      

export default function ImageTable() {
  const [images, setImages] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  const rowsPerPage = 15;
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  /* ================= FETCH DATA ================= */
  const fetchData = async () => {
    try {
      const res = await axios.get(`${API}/mail`);

      const data = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      const storedDates =
        JSON.parse(localStorage.getItem("enrollDates")) || {};

      const updatedData = data.map((item) => {
        if (!storedDates[item.id]) {
          storedDates[item.id] = new Date().toISOString();
        }

        return {
          ...item,
          enrollDate: storedDates[item.id],
        };
      });

      localStorage.setItem("enrollDates", JSON.stringify(storedDates));
      setImages(updatedData);

    } catch (err) {
      toast.error("Cannot connect to server");
    }
  };

  /* ================= COMMON EXCEL FUNCTION ================= */
  const generateExcelFile = (records) => {
    const exportData = records.map((item, index) => ({
      SNo: index + 1,
      Name: item.name,
      Course: item.course,
      Email: item.email,
      Number: item.number,
      EnrollDate: new Date(item.enrollDate).toLocaleDateString("en-IN"),
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const blob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = `Students_${Date.now()}.xlsx`;
    link.click();
  };

  /* ================= MANUAL DOWNLOAD ================= */
  const downloadExcel = () => {
    if (images.length === 0) {
      toast.error("No records available");
      return;
    }

    generateExcelFile(images);
    toast.success("Excel downloaded successfully");
  };

  /* ================= AUTO DOWNLOAD WHEN 100 ================= */
  const autoDownloadAndDelete = async (records) => {
    try {
      setIsExporting(true);

      generateExcelFile(records);
      toast.success("Auto Excel downloaded (100 records)");

      // Delete 100 records
      for (let item of records) {
        await axios.delete(`${API}/mail/${item.id}`);
      }

      toast.success("100 Records deleted automatically");
      fetchData();

    } catch (error) {
      toast.error("Auto export failed");
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => {
    if (images.length >= 5 && !isExporting) {
      const firstHundred = images.slice(0, 100);
      autoDownloadAndDelete(firstHundred);
    }
  }, [images]);

  /* ================= FILTER ================= */
  const filteredImages = images.filter((item) => {
    const searchMatch = [item.name, item.course, item.email, item.number]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const dateMatch = selectedDate
      ? item.enrollDate?.slice(0, 10) === selectedDate
      : true;

    return searchMatch && dateMatch;
  });

  /* ================= PAGINATION ================= */
  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  const currentRows = filteredImages.slice(firstIndex, lastIndex);
  const totalPages = Math.max(
    1,
    Math.ceil(filteredImages.length / rowsPerPage)
  );

  return (
    <main className="mt-[120px] ml-[250px] flex justify-center">
  <div className="w-full max-w-5xl px-4">
    <div className="w-full bg-white shadow-lg rounded-lg border mt-4">

          {/* HEADER */}
          <div className="bg-gradient-to-r  p-4 flex items-center justify-between">

              <button
                onClick={() => navigate("/home")}
                className="px-4 py-2 text-sm font-semibold rounded-full
                           bg-gradient-to-r from-gray-500 to-gray-700 text-white
                           shadow hover:scale-105 transition-all duration-300"
              >
                ⬅ Back
              </button>

            <h1 className="text-lg font-bold text-black text-center flex-1">
              Students Details
            </h1>

            <div className="flex gap-3">
              <button
                onClick={downloadExcel}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded shadow"
              >
                Download Excel
              </button>

              <span className="bg-white text-blue-700 px-4 py-1 rounded-full font-semibold text-sm shadow">
                Total: {filteredImages.length}
              </span>
            </div>

          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3">S.No</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Course</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Number</th>
                  <th className="px-4 py-3">Enroll Date</th>
                </tr>
              </thead>

              <tbody>
                {currentRows.map((img, index) => (
                  <tr key={img.id}>
                    <td className="px-4 py-3">
                      {firstIndex + index + 1}
                    </td>
                    <td className="px-4 py-3">{img.name}</td>
                    <td className="px-4 py-3">{img.course}</td>
                    <td className="px-4 py-3">{img.email}</td>
                    <td className="px-4 py-3">{img.number}</td>
                    <td className="px-4 py-3">
                      {new Date(img.enrollDate).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </main>
  );
}