import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">🦷 Dental Lab System</h1>
      <nav className="space-x-4">
        <Link to="/" className="hover:underline">Login</Link>
        <Link to="/technician" className="hover:underline">Technician</Link>
        <Link to="/dentist" className="hover:underline">Dentist</Link>
      </nav>
    </header>
  );
}

export default Header;
