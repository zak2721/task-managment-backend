const express = require("express");
const { protect, adminOnly } = require("../middlewares/authMiddleware");
const {
  getUsers,
  getUserById,
  deleteUser
} = require("../controllers/userController"); // ✅ Correct import

const router = express.Router();

// ✅ Get all users (Admin only)
router.get("/", protect, adminOnly, getUsers);

// ✅ Get a specific user by ID
router.get("/:id", protect, getUserById);

// ✅ Delete a user (Admin only)
router.delete("/:id", protect, adminOnly, deleteUser);

module.exports = router;
