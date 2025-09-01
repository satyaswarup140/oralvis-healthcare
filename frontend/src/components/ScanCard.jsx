import React from "react";

function ScanCard({ scan }) {
  return (
    <div className="border rounded-lg p-4 shadow-md bg-white">
      <h2 className="font-semibold">{scan.patientName}</h2>
      <p>Type: {scan.type}</p>
      <p>Status: <span className="font-medium">{scan.status}</span></p>
    </div>
  );
}

export default ScanCard;
