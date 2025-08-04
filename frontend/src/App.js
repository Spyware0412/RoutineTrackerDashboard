import React, { useState, useEffect } from "react";
import TaskCard from "./components/TaskCard";
import Sidebar from "./components/Sidebar";
import TaskForm from "./components/TaskForm";
import AnalogClock from "./components/AnalogClock";

const convertTo24Hour = (time12h) => {
  if (!time12h.includes("AM") && !time12h.includes("PM")) return time12h;
  let [time, modifier] = time12h.trim().split(" ");
  let [hours, minutes] = time.split(":").map(Number);
  if (modifier === "PM" && hours !== 12) hours += 12;
  if (modifier === "AM" && hours === 12) hours = 0;
  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
};

const defaultTasks = [
  {
    id: 1,
    title: "Sample Task",
    startTime: "09:00 AM",
    endTime: "10:00 AM",
    duration: "1h",
    status: "pending",
  },
];

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    darkMode ? root.classList.add("dark") : root.classList.remove("dark");
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState("today");

  const handleReset = () => {
    localStorage.removeItem("tasks");
    localStorage.removeItem("points");
    setTasks([]);
    setPoints(0);
  };

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("routineTasks");
    return saved ? JSON.parse(saved) : defaultTasks;
  });

  const [points, setPoints] = useState(() => {
    const saved = localStorage.getItem("routinePoints");
    return saved ? parseInt(saved, 10) : 0;
  });

  useEffect(() => {
    localStorage.setItem("routineTasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("routinePoints", points.toString());
  }, [points]);

  const addTask = ({ title, startTime, endTime }) => {
    const [startHour, startMin] = convertTo24Hour(startTime).split(":").map(Number);
    const [endHour, endMin] = convertTo24Hour(endTime).split(":").map(Number);

    const start = new Date(0, 0, 0, startHour, startMin);
    const end = new Date(0, 0, 0, endHour, endMin);

    let diff = (end - start) / (1000 * 60);
    if (diff < 0) diff += 24 * 60;

    const duration = diff >= 60
      ? `${Math.floor(diff / 60)}h ${diff % 60 ? diff % 60 + "m" : ""}`
      : `${diff} minutes`;

    const newTask = {
      id: Date.now(),
      title,
      startTime,
      endTime,
      duration,
      status: "pending",
      date: new Date().toISOString().split("T")[0],
    };

    setTasks([...tasks, newTask]);
  };

  const updateStatus = (id, newStatus) => {
    const updated = tasks.map((task) => {
      if (task.id === id && task.status === "pending") {
        const now = new Date();
        now.setSeconds(0, 0);

        const [startHour, startMin] = convertTo24Hour(task.startTime).split(":").map(Number);
        const [endHour, endMin] = convertTo24Hour(task.endTime).split(":").map(Number);

        const startTime = new Date();
        startTime.setHours(startHour, startMin, 0, 0);

        const endTime = new Date();
        endTime.setHours(endHour, endMin, 0, 0);

        if (newStatus === "completed") {
          if (now >= startTime && now <= endTime) {
            setPoints((prev) => prev + 10);
            return { ...task, status: "completed" };
          } else {
            alert("⏰ You can only complete this task during its scheduled time.");
            return task;
          }
        } else if (newStatus === "missed") {
          setPoints((prev) => prev - 5);
          return { ...task, status: "missed" };
        }
      }
      return task;
    });

    setTasks(updated);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
  <div
    className="min-h-screen overflow-x-hidden bg-cover bg-center bg-no-repeat relative"
    style={{ backgroundImage: "url('/bg.gif')" }}
  >
    {/* 🔳 Overlay layer */}
    <div className="absolute inset-0 bg-black/50 z-0" />

    {/* 📦 App content */}
    <div className="relative z-10">
      <AnalogClock />

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 right-4 z-50 bg-gray-800 dark:bg-white text-white dark:text-black px-4 py-2 rounded shadow-md"
      >
        {darkMode ? "☀" : "🌙"}
      </button>

      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 bg-blue-600 text-white px-3 py-2 rounded shadow-lg"
      >
        {sidebarOpen ? "✖" : "☰"}
      </button>

      <div className="flex min-h-screen pt-16 md:pt-0 text-black dark:text-white">
        <div className={`${sidebarOpen ? "block" : "hidden"} md:block`}>
          <Sidebar
            currentView={currentView}
            setCurrentView={setCurrentView}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            handleReset={handleReset}
          />
        </div>

        <main className="flex-0 p-1">
          <h2 className="text-3xl font-semibold mb-4 text-blue-200 dark:text-white">
            {currentView === "today" ? "--> Today's Routine" : "---> All Tasks"}
          </h2>
          <h3 className="text-xl font-semibold mb-6 text-gray-200 dark:text-gray-300">
            🎯 Points: <span className="text-blue-400 dark:text-blue-300">{points}</span>
          </h3>

          <TaskForm addTask={addTask} />

          {currentView === "today" ? (
            <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 gap-4 w-full">
              {[...tasks]
                .filter((task) => task.status === "pending")
                .sort((a, b) => {
                  const order = { pending: 0, completed: 1, missed: 2 };
                  return order[a.status] - order[b.status];
                })
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    updateStatus={updateStatus}
                    deleteTask={deleteTask}
                  />
                ))}
            </div>
          ) : (
            Object.entries(
              tasks.reduce((grouped, task) => {
                const date = task.date || "No Date";
                if (!grouped[date]) grouped[date] = [];
                grouped[date].push(task);
                return grouped;
              }, {})
            )
              .sort(([a], [b]) => new Date(b) - new Date(a))
              .map(([date, dateTasks]) => (
                <div key={date} className="mb-10">
                  <h4 className="text-xl font-bold mb-4 text-blue-600 dark:text-blue-300">
                    📅 {date}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 gap-4 w-full">
                    {dateTasks
                      .sort((a, b) => {
                        const order = { pending: 0, completed: 1, missed: 2 };
                        return order[a.status] - order[b.status];
                      })
                      .map((task) => (
                        <TaskCard
                          key={task.id}
                          task={task}
                          updateStatus={updateStatus}
                          deleteTask={deleteTask}
                        />
                      ))}
                  </div>
                </div>
              ))
          )}
        </main>
      </div>
    </div>
  </div>
);

}

export default App;
