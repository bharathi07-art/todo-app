import { useState, useEffect } from "react";
import {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/api";

const useTasks = () => {
  const [tasks,   setTasks]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  // ── Fetch all tasks ──────────────────────────────────
  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAllTasks();
      setTasks(res.data.tasks);
    } catch (err) {
      setError("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  // ── Fetch on mount ───────────────────────────────────
  useEffect(() => {
    fetchTasks();
  }, []);

  // ── Add task ─────────────────────────────────────────
  const addTask = async (taskData) => {
    try {
      const res = await createTask(taskData);
      setTasks(prev => [res.data.task, ...prev]);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Failed to create task",
      };
    }
  };

  // ── Update task ──────────────────────────────────────
  const editTask = async (id, taskData) => {
    try {
      const res = await updateTask(id, taskData);
      setTasks(prev =>
        prev.map(t => t._id === id ? res.data.task : t)
      );
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Failed to update task",
      };
    }
  };

  // ── Delete task ──────────────────────────────────────
  const removeTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks(prev => prev.filter(t => t._id !== id));
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Failed to delete task",
      };
    }
  };

  // ── Complete toggle ──────────────────────────────────
  const toggleComplete = async (task) => {
    const newStatus = task.status === "completed" ? "pending" : "completed";
    return await editTask(task._id, { ...task, status: newStatus });
  };

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    addTask,
    editTask,
    removeTask,
    toggleComplete,
  };
};

export default useTasks;