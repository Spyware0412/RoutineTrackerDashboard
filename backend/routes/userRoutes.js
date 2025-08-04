const express = require("express");
const router = express.Router();
const {
  createOrLoginUser,
  getUserStats,
} = require("../controllers/userController");

router.post("/", createOrLoginUser); // POST /api/users
router.get("/stats/:userId", getUserStats); // GET /api/users/stats/:userId

module.exports = router;
