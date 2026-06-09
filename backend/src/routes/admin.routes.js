import express from "express";
import { getAllTasks } from "../controllers/admin.controller.js";
import { authorizeRoles, protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/tasks", protect, authorizeRoles("admin"), getAllTasks);

export default router;
