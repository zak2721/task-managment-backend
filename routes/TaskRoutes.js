const express = require("express");
const { protect, adminOnly } = require("../middlewares/authMiddleware");
const {
  getDashboardData,
  getUserDashboardData,
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
  updateTaskChecklist,
} = require("../controllers/taskController");

const router = express.Router();

// ===== Dashboard Routes =====
// Admin-only dashboard data
router.get("/dashboard-data", protect, adminOnly, getDashboardData);

// User-specific dashboard data
router.get("/user-dashboard-data", protect, getUserDashboardData);

// ===== Task Routes =====
// Get all tasks (admin: all, user: only assigned)
router.get("/", protect, getTasks);

// Get single task by ID
router.get("/:id", protect, getTaskById);

// Create new task (Admin only)
router.post("/", protect, adminOnly, createTask);

// Update task details
router.put("/:id", protect, updateTask);

// Delete a task (Admin only)
router.delete("/:id", protect, adminOnly, deleteTask);

// Update task status
router.put("/:id/status", protect, updateTaskStatus);

// Update task checklist
router.put("/:id/todo", protect, updateTaskChecklist);

module.exports = router;
