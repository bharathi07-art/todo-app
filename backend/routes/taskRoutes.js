import express from 'express';
import Task from '../models/task.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// ── GET all tasks ────────────────────────────────────────
router.get('/', authMiddleware, async (req, res) => {
  try {
    console.log("GET tasks - req.user:", req.user);

    const tasks = await Task
      .find({ user_id: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count:   tasks.length,
      tasks
    });
  } catch (err) {
    console.log("Get tasks error:", err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── POST create task ─────────────────────────────────────
router.post('/', authMiddleware, async (req, res) => {
  try {
    console.log("POST task - req.user:", req.user);
    console.log("POST task - req.body:", req.body);

    const { title, description, status, priority, due_date } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Task title is required' });
    }

    const newTask = new Task({
      user_id:     req.user.id,          // ✅ matches JWT payload
      title,
      description: description || "",
      status:      status      || 'pending',
      priority:    priority    || 'medium',
      due_date:    due_date    ? new Date(due_date) : null
    });

    const task = await newTask.save();

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      task
    });

  } catch (err) {
    console.log("Create task error:", err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── GET single task ──────────────────────────────────────
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const task = await Task.findOne({
      _id:     req.params.id,
      user_id: req.user.id
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json({ success: true, task });

  } catch (err) {
    console.log("Get task error:", err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── PUT update task ──────────────────────────────────────
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    console.log("PUT task - req.user:", req.user);
    console.log("PUT task - req.body:", req.body);

    const { title, description, status, priority, due_date } = req.body;

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user_id: req.user.id },
      {
        title,
        description,
        status,
        priority,
        due_date: due_date ? new Date(due_date) : null
      },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      task
    });

  } catch (err) {
    console.log("Update task error:", err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── DELETE task ──────────────────────────────────────────
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id:     req.params.id,
      user_id: req.user.id
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });

  } catch (err) {
    console.log("Delete task error:", err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;