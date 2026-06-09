import Task from "../models/Task.js";
import asyncHandler from "../utils/asyncHandler.js";

const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    description: req.body.description,
    status: req.body.status,
    createdBy: req.user._id
  });

  res.status(201).json({ success: true, task });
});

const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, count: tasks.length, tasks });
});

const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, createdBy: req.user._id });

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  res.json({ success: true, task });
});

const updateTask = asyncHandler(async (req, res) => {
  const updates = {};
  ["title", "description", "status"].forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, createdBy: req.user._id },
    updates,
    { new: true, runValidators: true }
  );

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  res.json({ success: true, task });
});

const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  const isOwner = task.createdBy.toString() === req.user._id.toString();
  const isAdmin = req.user.role === "admin";

  if (!isOwner && !isAdmin) {
    return res.status(403).json({ success: false, message: "Only task owners or admins can delete tasks" });
  }

  await task.deleteOne();
  res.json({ success: true, message: "Task deleted" });
});

export {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask
};
