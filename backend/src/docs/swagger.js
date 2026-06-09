import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Task Management API",
      version: "1.0.0",
      description: "JWT-secured REST API with task CRUD operations"
    },
    servers: [
      {
        url: "http://localhost:5000/api/v1",
        description: "Local API v1"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      },
      schemas: {
        AuthResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            token: { type: "string", example: "jwt-token" },
            user: { $ref: "#/components/schemas/User" }
          }
        },
        ErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string", example: "Error message" }
          }
        },
        User: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            email: { type: "string" },
            role: { type: "string", enum: ["user", "admin"] }
          }
        },
        Task: {
          type: "object",
          properties: {
            _id: { type: "string" },
            title: { type: "string" },
            description: { type: "string" },
            status: { type: "string", enum: ["pending", "in-progress", "completed"] },
            createdBy: { type: "string" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" }
          }
        }
      }
    },
    paths: {
      "/auth/register": {
        post: {
          summary: "Register user",
          tags: ["Auth"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["name", "email", "password"],
                  properties: {
                    name: { type: "string", example: "Ada Lovelace" },
                    email: { type: "string", example: "ada@example.com" },
                    password: { type: "string", example: "secret123" },
                    role: { type: "string", enum: ["user", "admin"], example: "user" }
                  }
                }
              }
            }
          },
          responses: {
            201: { description: "Registered", content: { "application/json": { schema: { $ref: "#/components/schemas/AuthResponse" } } } },
            400: { description: "Validation error", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } }
          }
        }
      },
      "/auth/login": {
        post: {
          summary: "Login user",
          tags: ["Auth"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "password"],
                  properties: {
                    email: { type: "string", example: "ada@example.com" },
                    password: { type: "string", example: "secret123" }
                  }
                }
              }
            }
          },
          responses: {
            200: { description: "Logged in", content: { "application/json": { schema: { $ref: "#/components/schemas/AuthResponse" } } } },
            401: { description: "Invalid credentials", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } }
          }
        }
      },
      "/tasks": {
        get: {
          summary: "Get logged-in user's tasks",
          tags: ["Tasks"],
          security: [{ bearerAuth: [] }],
          responses: {
            200: { description: "Task list" },
            401: { description: "Unauthorized" }
          }
        },
        post: {
          summary: "Create task",
          tags: ["Tasks"],
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title"],
                  properties: {
                    title: { type: "string", example: "Build API" },
                    description: { type: "string", example: "Implement task endpoints" },
                    status: { type: "string", enum: ["pending", "in-progress", "completed"] }
                  }
                }
              }
            }
          },
          responses: {
            201: { description: "Created" },
            400: { description: "Validation error" },
            401: { description: "Unauthorized" }
          }
        }
      },
      "/tasks/{id}": {
        get: {
          summary: "Get single task",
          tags: ["Tasks"],
          security: [{ bearerAuth: [] }],
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Task details" },
            404: { description: "Task not found" }
          }
        },
        put: {
          summary: "Update task",
          tags: ["Tasks"],
          security: [{ bearerAuth: [] }],
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          requestBody: {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    description: { type: "string" },
                    status: { type: "string", enum: ["pending", "in-progress", "completed"] }
                  }
                }
              }
            }
          },
          responses: {
            200: { description: "Updated" },
            404: { description: "Task not found" }
          }
        },
        delete: {
          summary: "Delete task",
          tags: ["Tasks"],
          security: [{ bearerAuth: [] }],
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Deleted" },
            403: { description: "Forbidden" },
            404: { description: "Task not found" }
          }
        }
      },
      "/admin/tasks": {
        get: {
          summary: "Get all tasks as admin",
          tags: ["Admin"],
          security: [{ bearerAuth: [] }],
          responses: {
            200: { description: "All tasks from all users" },
            401: { description: "Unauthorized" },
            403: { description: "Forbidden" }
          }
        }
      }
    }
  },
  apis: []
};

export default swaggerJsdoc(options);
