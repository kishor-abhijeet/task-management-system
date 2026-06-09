import Task from "../models/Task.js";
import asyncHandler from "../utils/asyncHandler.js";

const getAllTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find()
    .populate("createdBy", "name email role")
    .sort({ createdAt: -1 });

  res.json({ success: true, count: tasks.length, tasks });
});

export { getAllTasks };
