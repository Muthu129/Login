const express = require("express");
const router = express.Router();
const userController = require("../controller/user_controller");

// Users routes
router.get("/", userController.getUsers);
router.post("/", userController.createUser);
router.delete("/:id", userController.deleteUserById);
router.delete("/", userController.deleteAllUsers);
router.post("/login", userController.login);

module.exports = router;
