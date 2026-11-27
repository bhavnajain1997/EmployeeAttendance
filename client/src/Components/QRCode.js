import React, { useState, useEffect, useCallback } from "react";
import { QRCodeSVG } from "qrcode.react";
import SideBar from "./Sidebar";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const QRCode = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [qrPayload, setQrPayload] = useState("");
  const [tokenCode, setTokenCode] = useState("");
  const [officeId, setOfficeId] = useState("OFFICE-HQ-01");
  const [countdown, setCountdown] = useState(30);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchLiveQrToken = useCallback(async () => {
    try {
      setError("");
      const response = await fetch(`${API_URL}/api/qr/current`);

      if (!response.ok) {
        throw new Error("Failed to fetch active QR token from server.");
      }

      const data = await response.json();

      const payload = JSON.stringify({
        officeId: data.officeId || "OFFICE-HQ-01",
        token: data.token,
        timestamp: Date.now(),
      });

      setQrPayload(payload);
      setTokenCode(data.token);
      setOfficeId(data.officeId || "OFFICE-HQ-01");
      setCountdown(data.expiresIn || 30);
    } catch (err) {
      setError("Unable to sync QR with backend server. Check port 5000.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveQrToken();

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          fetchLiveQrToken();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [fetchLiveQrToken]);

  return (
    <div className="min-h-screen bg-slate-950 flex w-full font-sans text-white">
      <SideBar
        isExpanded={isSidebarExpanded}
        setIsExpanded={setIsSidebarExpanded}
      />

      <main className="flex-1 min-w-0 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Display Paired: OFFICE-HQ-01</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight">
            Office Attendance QR Display
          </h1>

          <p className="text-xs text-slate-400 mt-2 mb-6">
            Scan this dynamic QR code using the Office Employee App to check in or check out.
          </p>

          {error ? (
            <div className="w-full p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm mb-6">
              {error}
            </div>
          ) : (
            <div className="p-4 bg-white rounded-2xl mb-4 shadow-lg min-h-[252px] min-w-[252px] flex items-center justify-center">
              {loading || !qrPayload ? (
                <span className="text-slate-900 text-sm font-medium">
                  Generating QR...
                </span>
              ) : (
                <QRCodeSVG value={qrPayload} size={220} level="H" />
              )}
            </div>
          )}

          {tokenCode && (
            <p className="text-xs font-mono text-slate-500 mb-3">
              Active Token: {tokenCode}
            </p>
          )}

          <p className="text-sm text-slate-300 mb-5">
            QR refreshes in:{" "}
            <span className="text-cyan-400 font-bold">{countdown}s</span>
          </p>

          <button
            type="button"
            onClick={fetchLiveQrToken}
            className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition cursor-pointer"
          >
            Sync Now
          </button>
        </div>
      </main>
    </div>
  );
};

export default QRCode;