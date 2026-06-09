import express from "express";
import {
  createTask,
  deleteTask,
  getTask,
  getTasks,
  updateTask
} from "../controllers/task.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import {
  createTaskValidator,
  mongoIdParamValidator,
  updateTaskValidator
} from "../validators/task.validators.js";

const router = express.Router();

router.use(protect);

router
  .route("/")
  .post(createTaskValidator, validate, createTask)
  .get(getTasks);

router
  .route("/:id")
  .get(mongoIdParamValidator, validate, getTask)
  .put(updateTaskValidator, validate, updateTask)
  .delete(mongoIdParamValidator, validate, deleteTask);

export default router;
