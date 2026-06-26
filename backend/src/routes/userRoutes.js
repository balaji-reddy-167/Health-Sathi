const express = require("express");
const router = express.Router();
const { getDoctors } = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const { getAllUsers } = require("../controllers/userControllers");

router.get("/doctors", getDoctors);
router.get("/all", authMiddleware,getAllUsers);

module.exports = router;