import { body, param } from "express-validator";

const mongoIdParamValidator = [
  param("id").isMongoId().withMessage("Valid task id is required")
];

const createTaskValidator = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").optional().trim().isLength({ max: 1000 }).withMessage("Description is too long"),
  body("status")
    .optional()
    .isIn(["pending", "in-progress", "completed"])
    .withMessage("Status must be pending, in-progress, or completed")
];

const updateTaskValidator = [
  ...mongoIdParamValidator,
  body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
  body("description").optional().trim().isLength({ max: 1000 }).withMessage("Description is too long"),
  body("status")
    .optional()
    .isIn(["pending", "in-progress", "completed"])
    .withMessage("Status must be pending, in-progress, or completed")
];

export {
  createTaskValidator,
  mongoIdParamValidator,
  updateTaskValidator
};
