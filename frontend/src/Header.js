import React from "react";

function Header({ setSidebarOpen }) {
  return (
    <div className="bg-white p-4 shadow flex justify-between items-center">
      <button
        onClick={() => setSidebarOpen(true)}
        className="text-2xl text-blue-900"
      >
        ☰
      </button>
      <h2 className="text-xl font-bold text-blue-900">My Routine</h2>
    </div>
  );
}

export default Header;