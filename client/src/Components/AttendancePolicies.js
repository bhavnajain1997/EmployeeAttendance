import React, { useState, useEffect } from "react";
import SideBar from "./Sidebar";
import policiesData from "../utilis/policiesData.json";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const AttendancePolicies = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [openItems, setOpenItems] = useState({ 0: true });

  const [policyConfig, setPolicyConfig] = useState({
    shiftStart: "09:30",
    shiftEnd: "18:30",
    graceMinutes: 15,
    monthlyWfhLimit: 4,
  });
  const [loadingConfig, setLoadingConfig] = useState(true);
  const [savingConfig, setSavingConfig] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const { policies, barData, pieData } = policiesData;

  useEffect(() => {
    const fetchPolicy = async () => {
      try {
        const response = await fetch(`${API_URL}/api/policies`);
        if (response.ok) {
          const data = await response.json();
          setPolicyConfig({
            shiftStart: data.shiftStart || "09:30",
            shiftEnd: data.shiftEnd || "18:30",
            graceMinutes: data.graceMinutes ?? 15,
            monthlyWfhLimit: data.monthlyWfhLimit ?? 4,
          });
        }
      } catch (error) {
        setStatusMessage("Could not load live policy settings from server.");
      } finally {
        setLoadingConfig(false);
      }
    };

    fetchPolicy();
  }, []);

  const handleSavePolicy = async (e) => {
    e.preventDefault();
    setSavingConfig(true);
    setStatusMessage("");

    try {
      const response = await fetch(`${API_URL}/api/policies`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shiftStart: policyConfig.shiftStart,
          shiftEnd: policyConfig.shiftEnd,
          graceMinutes: Number(policyConfig.graceMinutes),
          monthlyWfhLimit: Number(policyConfig.monthlyWfhLimit),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update policy settings.");
      }

      setStatusMessage("Attendance and WFH policy rules updated successfully.");
    } catch (error) {
      setStatusMessage(error.message || "Error saving policy settings.");
    } finally {
      setSavingConfig(false);
    }
  };

  const togglePolicy = (index) => {
    setOpenItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex w-full font-sans">
      <SideBar
        isExpanded={isSidebarExpanded}
        setIsExpanded={setIsSidebarExpanded}
      />

      <main className="flex-1 min-w-0 p-6 lg:p-8 flex flex-col gap-6 overflow-y-auto">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Attendance Policies & Limits
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Configure active shift rules, grace period thresholds, and WFH allowances.
          </p>
        </div>

        <form
          onSubmit={handleSavePolicy}
          className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Active Rule Configuration
              </h2>
              <p className="text-xs text-slate-500">
                Changes saved here directly control backend late check-in and WFH validation.
              </p>
            </div>

            <button
              type="submit"
              disabled={loadingConfig || savingConfig}
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-blue-950 text-white hover:bg-blue-900 transition cursor-pointer disabled:opacity-60 self-start sm:self-auto"
            >
              {savingConfig ? "Saving Rules..." : "Save Policy Rules"}
            </button>
          </div>

          {statusMessage && (
            <p className="text-xs font-medium text-blue-900 bg-blue-50 border border-blue-200 px-3 py-2 rounded-lg">
              {statusMessage}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Shift Start Time
              </label>
              <input
                type="time"
                value={policyConfig.shiftStart}
                onChange={(e) =>
                  setPolicyConfig({ ...policyConfig, shiftStart: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-950"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Shift End Time
              </label>
              <input
                type="time"
                value={policyConfig.shiftEnd}
                onChange={(e) =>
                  setPolicyConfig({ ...policyConfig, shiftEnd: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-950"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Late Grace Period (Mins)
              </label>
              <input
                type="number"
                min="0"
                max="120"
                value={policyConfig.graceMinutes}
                onChange={(e) =>
                  setPolicyConfig({
                    ...policyConfig,
                    graceMinutes: e.target.value,
                  })
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-950"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Monthly WFH Cap (Days)
              </label>
              <input
                type="number"
                min="0"
                max="31"
                value={policyConfig.monthlyWfhLimit}
                onChange={(e) =>
                  setPolicyConfig({
                    ...policyConfig,
                    monthlyWfhLimit: e.target.value,
                  })
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-950"
              />
            </div>
          </div>
        </form>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 flex flex-col gap-3">
            {policies.map((policy, index) => {
              const isOpen = !!openItems[index];

              return (
                <div
                  key={policy.id || index}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => togglePolicy(index)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-slate-50 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-900 flex items-center justify-center shrink-0">
                        <i className={`${policy.icon} text-base`}></i>
                      </div>
                      <h4 className="text-base font-semibold text-slate-900">
                        {policy.title}
                      </h4>
                    </div>

                    <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 shrink-0 ml-2">
                      <i
                        className={`fa-solid ${
                          isOpen ? "fa-minus text-blue-900" : "fa-plus"
                        } text-sm`}
                      ></i>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-slate-600 border-t border-slate-100 bg-slate-50/50 leading-relaxed">
                      <p>{policy.content}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                Shift Hours Threshold (Hours)
              </h3>
              <div className="w-full h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="hours" fill="#172554" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900 mb-2 pb-2 border-b border-slate-100">
                Monthly Days Distribution
              </h3>
              <div className="w-full h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={70}
                      innerRadius={40}
                      paddingAngle={4}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AttendancePolicies;