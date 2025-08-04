import React, { useState } from "react";

function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("12:00");
  const [startPeriod, setStartPeriod] = useState("AM");
  const [endTime, setEndTime] = useState("01:00");
  const [endPeriod, setEndPeriod] = useState("AM");

  const handleSubmit = (e) => {
    e.preventDefault();

    const task = {
      id: Date.now(),
      title,
      status: "pending",
      startTime: `${startTime} ${startPeriod}`,
      endTime: `${endTime} ${endPeriod}`,
    };

    addTask(task);

    // Clear form
    setTitle("");
    setStartTime("12:00");
    setStartPeriod("AM");
    setEndTime("01:00");
    setEndPeriod("AM");
  };

  return (
    <div className="bg-white dark:bg-gray-800 dark:text-white shadow-md p-6 rounded-lg border border-gray-300 dark:border-gray-600 w-full max-w-md ml-0 mb-6">
      <h2 className="text-xl font-semibold mb-4 text-center">Add New Task</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full border px-3 py-2 rounded bg-white text-black dark:bg-gray-700 dark:text-white dark:border-gray-500"
        />

        <div className="flex gap-4">
          <div className="flex flex-col w-1/2">
            <label className="text-sm font-semibold mb-1 dark:text-gray-300">Start Time</label>
            <div className="flex gap-2">
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
                className="w-full border px-2 py-1 rounded bg-white text-black dark:bg-gray-700 dark:text-white dark:border-gray-500"
              />
              <select
                value={startPeriod}
                onChange={(e) => setStartPeriod(e.target.value)}
                className="border px-2 py-1 rounded bg-white text-black dark:bg-gray-700 dark:text-white dark:border-gray-500"
              >
                <option>AM</option>
                <option>PM</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col w-1/2">
            <label className="text-sm font-semibold mb-1 dark:text-gray-300">End Time</label>
            <div className="flex gap-2">
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
                className="w-full border px-2 py-1 rounded bg-white text-black dark:bg-gray-700 dark:text-white dark:border-gray-500"
              />
              <select
                value={endPeriod}
                onChange={(e) => setEndPeriod(e.target.value)}
                className="border px-2 py-1 rounded bg-white text-black dark:bg-gray-700 dark:text-white dark:border-gray-500"
              >
                <option>AM</option>
                <option>PM</option>
              </select>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded dark:bg-blue-800 dark:hover:bg-blue-900"
        >
          Add Task
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
