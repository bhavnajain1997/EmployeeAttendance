import React, { useState, useEffect } from "react";
import SideBar from "./Sidebar";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const AttendanceRecord = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingRecord, setEditingRecord] = useState(null);
  const [updatedStatus, setUpdatedStatus] = useState("Present");
  const [saving, setSaving] = useState(false);

  const fetchAttendance = async () => {
    try {
      setError("");
      const response = await fetch(`${API_URL}/api/attendance`);

      if (!response.ok) {
        throw new Error("Unable to load attendance records");
      }

      const data = await response.json();
      setRecords(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Could not load attendance. Please check your backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const openRegularizeModal = (record) => {
    setEditingRecord(record);
    setUpdatedStatus(record.status || "Present");
  };

  const handleSaveCorrection = async (e) => {
    e.preventDefault();
    if (!editingRecord) return;

    setSaving(true);
    try {
      const response = await fetch(
        `${API_URL}/api/attendance/${editingRecord._id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: updatedStatus }),
        }
      );

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to update attendance status.");
      }

      setEditingRecord(null);
      await fetchAttendance();
    } catch (err) {
      alert(err.message || "Unable to save attendance correction.");
    } finally {
      setSaving(false);
    }
  };

  const filteredRecords = records.filter((record) => {
    const employeeSearch = `${record.employeeId || ""} ${
      record.employeeName || ""
    }`.toLowerCase();

    const matchesSearch = employeeSearch.includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All Status" ||
      (record.status || "").toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const formatTime = (date) => {
    if (!date) return "--";

    const value = new Date(date);

    if (Number.isNaN(value.getTime())) return "--";

    return value.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getActiveHours = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return "0h 00m";

    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();

    if (Number.isNaN(start) || Number.isNaN(end) || end < start) {
      return "0h 00m";
    }

    const totalMinutes = Math.floor((end - start) / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return `${hours}h ${String(minutes).padStart(2, "0")}m`;
  };

  const formatDate = (date) => {
    if (!date) return "--";

    const value = new Date(`${date}T00:00:00`);

    return Number.isNaN(value.getTime())
      ? date
      : value.toLocaleDateString("en-CA");
  };

  const getStatusStyle = (status) => {
    switch ((status || "").toLowerCase()) {
      case "present":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "late":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "wfh":
        return "bg-sky-50 text-sky-700 border-sky-200";
      case "half day":
      case "half-day":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "absent":
        return "bg-rose-50 text-rose-700 border-rose-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex w-full font-sans">
      <SideBar
        isExpanded={isSidebarExpanded}
        setIsExpanded={setIsSidebarExpanded}
      />

      <main className="flex-1 min-w-0 p-6 lg:p-8 flex flex-col gap-6 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Attendance Records
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Daily employee check-in logs, status filters, and HR attendance corrections.
            </p>
          </div>

          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-blue-50 text-blue-950 border border-blue-200">
            Total Logs: {records.length}
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-72">
            <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search employee..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-950"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-auto border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 outline-none bg-white"
          >
            <option>All Status</option>
            <option>Present</option>
            <option>Late</option>
            <option>WFH</option>
            <option>Half Day</option>
            <option>Absent</option>
          </select>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          {loading ? (
            <p className="p-8 text-center text-slate-500">
              Loading attendance records...
            </p>
          ) : error ? (
            <p className="p-8 text-center text-rose-600">{error}</p>
          ) : filteredRecords.length === 0 ? (
            <p className="p-8 text-center text-slate-500">
              No attendance records found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-700">
                <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-4 px-5">Employee ID</th>
                    <th className="py-4 px-5">Employee Name</th>
                    <th className="py-4 px-5">Date</th>
                    <th className="py-4 px-5">Check-In</th>
                    <th className="py-4 px-5">Check-Out</th>
                    <th className="py-4 px-5">Active Hours</th>
                    <th className="py-4 px-5">Status</th>
                    <th className="py-4 px-5 text-center">Regularize</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredRecords.map((record) => (
                    <tr
                      key={record._id}
                      className="hover:bg-slate-50/70 transition"
                    >
                      <td className="py-4 px-5 font-medium text-slate-900">
                        {record.employeeId}
                      </td>
                      <td className="py-4 px-5 font-medium text-slate-800">
                        {record.employeeName || "Unknown Employee"}
                      </td>
                      <td className="py-4 px-5 text-slate-500">
                        {formatDate(record.date)}
                      </td>
                      <td className="py-4 px-5">
                        {formatTime(record.checkIn)}
                      </td>
                      <td className="py-4 px-5">
                        {formatTime(record.checkOut)}
                      </td>
                      <td className="py-4 px-5 font-semibold">
                        {getActiveHours(record.checkIn, record.checkOut)}
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-full border ${getStatusStyle(
                            record.status
                          )}`}
                        >
                          {record.status || "Unknown"}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-center">
                        <button
                          type="button"
                          onClick={() => openRegularizeModal(record)}
                          className="px-3 py-1 text-xs font-semibold rounded-lg bg-blue-50 text-blue-950 hover:bg-blue-100 border border-blue-200 transition cursor-pointer"
                        >
                          Edit Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {editingRecord && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <h3 className="text-base font-bold text-slate-900">
                  Attendance Correction
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingRecord(null)}
                  className="text-slate-400 hover:text-slate-700 text-sm cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveCorrection} className="space-y-4">
                <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <p>
                    <span className="font-semibold text-slate-900">Employee:</span>{" "}
                    {editingRecord.employeeName} ({editingRecord.employeeId})
                  </p>
                  <p className="mt-1">
                    <span className="font-semibold text-slate-900">Date:</span>{" "}
                    {formatDate(editingRecord.date)}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Select Permitted Status
                  </label>
                  <select
                    value={updatedStatus}
                    onChange={(e) => setUpdatedStatus(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-950 bg-white"
                  >
                    <option value="Present">Present</option>
                    <option value="Late">Late</option>
                    <option value="WFH">WFH</option>
                    <option value="Half Day">Half Day</option>
                    <option value="Absent">Absent</option>
                  </select>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setEditingRecord(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-4 py-2 text-xs font-semibold bg-blue-950 text-white rounded-lg hover:bg-blue-900 transition cursor-pointer disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Update Status"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AttendanceRecord;