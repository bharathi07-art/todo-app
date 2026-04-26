import express from "express";
import Task from "../models/task.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ── GET all tasks ────────────────────────────────────────
router.get("/", authMiddleware, async (req, res, next) => {
  try {
    const tasks = await Task
      .find({ user_id: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (err) {
    next(err);
  }
});

// ── POST create task ─────────────────────────────────────
router.post("/", authMiddleware, async (req, res, next) => {
  try {
    const { title, description, status, priority, due_date } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Task title is required" });
    }

    const newTask = new Task({
      user_id: req.user.id,
      title: title.trim(),
      description: description ? description.trim() : "",
      status: status || "pending",
      priority: priority || "medium",
      due_date: due_date ? new Date(due_date) : null,
    });

    const task = await newTask.save();

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (err) {
    next(err);
  }
});

// ── GET single task ──────────────────────────────────────
router.get("/:id", authMiddleware, async (req, res, next) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user_id: req.user.id,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ success: true, task });
  } catch (err) {
    next(err);
  }
});

// ── PUT update task ──────────────────────────────────────
router.put("/:id", authMiddleware, async (req, res, next) => {
  try {
    const { title, description, status, priority, due_date } = req.body;

    if (title !== undefined && !title.trim()) {
      return res.status(400).json({ message: "Task title cannot be empty" });
    }

    const updateData = {};
    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (status !== undefined) updateData.status = status;
    if (priority !== undefined) updateData.priority = priority;
    if (due_date !== undefined) updateData.due_date = due_date ? new Date(due_date) : null;

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user_id: req.user.id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task,
    });
  } catch (err) {
    next(err);
  }
});

// ── DELETE task ──────────────────────────────────────────
router.delete("/:id", authMiddleware, async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user_id: req.user.id,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (err) {
    next(err);
  }
});

export default router;
