import React from "react";

function Sidebar({ currentView, setCurrentView, sidebarOpen, setSidebarOpen, handleReset }) {
  return (
    <aside
      className={`fixed top-0 left-0 w-64 bg-blue-900 dark:bg-gray-900 text-white h-full z-40 transform transition-transform duration-300 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Close button */}
      <button
        onClick={() => setSidebarOpen(false)}
        className="absolute top-2 right-2 text-white bg-blue-700 dark:bg-gray-700 px-2 py-1 rounded"
      >
        ✖
      </button>
      <br></br>
      <h1 className="text-2xl font-bold mb-4 mt-10 px-4">Routine Dashboard</h1>
      <ul className="space-y-2 mt-8 px-4">
        <li
          onClick={() => {
            setCurrentView("today");
            setSidebarOpen(false);
          }}
          className={`p-2 rounded cursor-pointer hover:bg-blue-700 dark:hover:bg-gray-700 ${
            currentView === "today" ? "bg-blue-800 dark:bg-gray-800" : ""
          }`}
        >
          Today
        </li>
        <li
          onClick={() => {
            setCurrentView("all");
            setSidebarOpen(false);
          }}
          className={`p-2 rounded cursor-pointer hover:bg-blue-700 dark:hover:bg-gray-700 ${
            currentView === "all" ? "bg-blue-800 dark:bg-gray-800" : ""
          }`}
        >
          All Tasks
        </li>
        <li className="p-2 rounded cursor-default text-gray-300 dark:text-gray-400">
          Points
        </li>
      </ul>
      <div className="absolute bottom-4 w-full px-4">
  <button
    onClick={() => {
      if (window.confirm("Are you sure you want to reset all tasks and points?")) {
        handleReset();
      }
    }}
    className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded dark:bg-red-700 dark:hover:bg-red-800"
  >
    Reset All Tasks
  </button>
</div>

    </aside>
  );
}

export default Sidebar;
