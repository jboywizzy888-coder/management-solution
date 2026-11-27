"use client";

import { createContext, useContext, useEffect, useState } from "react";

const TASKS_STORAGE_KEY = "dayleaf-tasks-v1";
const startingTasks = [
  { id: 1, title: "Prepare weekly operations report", description: "Summarize team updates for the Monday review.", completed: false },
  { id: 2, title: "Follow up with the design team", description: "Check that the onboarding screens are ready to review.", completed: false },
  { id: 3, title: "Organize shared project files", description: "Move the latest client documents into the team folder.", completed: false },
  { id: 4, title: "Send the updated staff schedule", description: "Share the latest rota with the operations team.", completed: true },
];

const TasksContext = createContext(null);

function isTaskList(value) {
  return Array.isArray(value) && value.every((task) =>
    task && Number.isFinite(task.id) && typeof task.title === "string" &&
    typeof task.description === "string" && typeof task.completed === "boolean"
  );
}

export default function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(startingTasks);
  const [hasLoadedTasks, setHasLoadedTasks] = useState(false);

  useEffect(() => {
    try {
      const savedTasks = window.localStorage.getItem(TASKS_STORAGE_KEY);
      if (savedTasks !== null) {
        const parsedTasks = JSON.parse(savedTasks);
        if (isTaskList(parsedTasks)) setTasks(parsedTasks);
      }
    } catch {
      // Use the starter list when browser storage is unavailable or invalid.
    }
    setHasLoadedTasks(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedTasks) return;
    try {
      window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // The app remains usable for this session if browser storage is blocked.
    }
  }, [tasks, hasLoadedTasks]);

  return <TasksContext.Provider value={{ tasks, setTasks }}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) throw new Error("useTasks must be used inside TaskProvider");
  return context;
}
