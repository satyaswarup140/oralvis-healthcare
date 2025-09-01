import React, { useEffect, useState } from "react";
import ScanCard from "../components/ScanCard";
import api from "../services/api";

function TechnicianDashboard() {
  const [scans, setScans] = useState([]);

  useEffect(() => {
    api.get("/scans").then((res) => setScans(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Technician Dashboard</h2>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {scans.map((scan) => (
          <ScanCard key={scan.id} scan={scan} />
        ))}
      </div>
    </div>
  );
}

export default TechnicianDashboard;
