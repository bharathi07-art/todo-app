import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User ID is required"],
    index: true,
  },
  title: {
    type: String,
    required: [true, "Task title is required"],
    trim: true,
    minlength: [1, "Title cannot be empty"],
    maxlength: [255, "Title cannot exceed 255 characters"],
  },
  description: {
    type: String,
    trim: true,
    default: "",
    maxlength: [1000, "Description cannot exceed 1000 characters"],
  },
  status: {
    type: String,
    enum: ["pending", "in-progress", "completed"],
    default: "pending",
  },
  priority: {
    type: String,
    enum: ["low", "medium", "high"],
    default: "medium",
  },
  due_date: {
    type: Date,
    default: null,
  },
}, { timestamps: true });

const Task = mongoose.model("Task", taskSchema);
export default Task;
