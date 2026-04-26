const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser
} = require("../controllers/authController");

const {
    verifyToken,
    allowRoles
} = require("../middleware/authMiddleware");

//////////////////////////////
// REGISTER ROUTE
//////////////////////////////
// Only Manager will use this later to create users
router.post(
    "/register",
    verifyToken,
    allowRoles("manager"),
    registerUser
);

//////////////////////////////
// LOGIN ROUTE
//////////////////////////////
// Used by all users (manager, NOC, team leader, technician)
router.post("/login", loginUser);

module.exports = router;