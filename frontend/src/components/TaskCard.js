import React from "react";

function TaskCard({ task, updateStatus, deleteTask }) {
  return (
    <div
      className={`bg-white dark:bg-gray-800 dark:text-white shadow-md p-4 rounded-lg border w-full max-w-md sm:max-w-lg md:max-w-xl px-4 ml-2 mr-2 sm:mx-auto mb-4

        ${
          task.status === "completed"
            ? "border-green-500"
            : task.status === "missed"
            ? "border-red-500"
            : "border-gray-300 dark:border-gray-600"
        }`}
    >
      <h3 className="text-xl font-medium break-words mb-2">{task.title}</h3>

      <p className="text-sm text-gray-600 dark:text-gray-300 break-words">
        🕗 {task.startTime} – {task.endTime} | ⏱️ Duration: {task.duration}
      </p>

      <div className="flex flex-col sm:flex-row flex-wrap gap-2 mt-4">
        <button
          className="flex-1 sm:flex-none bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded"
          onClick={() => updateStatus(task.id, "completed")}
        >
          Done
        </button>
        <button
          className="flex-1 sm:flex-none bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
          onClick={() => updateStatus(task.id, "missed")}
        >
          Missed
        </button>
        <button
          className="flex-1 sm:flex-none bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>

      {task.status !== "pending" && (
        <p
          className={`mt-3 text-sm font-medium ${
            task.status === "completed"
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          Status: {task.status}
        </p>
      )}
    </div>
  );
}

export default TaskCard;
