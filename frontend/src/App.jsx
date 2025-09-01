import React from "react";
import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import TechnicianDashboard from "./pages/TechnicianDashboard";
import DentistDashboard from "./pages/DentistDashboard";
import Header from "./components/Header";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-8 py-6">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-6 sm:p-10">
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/technician" element={<TechnicianDashboard />} />
            <Route path="/dentist" element={<DentistDashboard />} />
          </Routes>
        </div>
      </main>

      {/* Footer (Optional) */}
      <footer className="text-center text-gray-600 py-4 text-sm">
        © {new Date().getFullYear()} DentalCare System. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
