const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
  createUser,  createStore,  getDashboard, getAllUsers, getAllStores, getUserById , searchUsers
} = require("../controllers/adminController");

router.post(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  createUser
);

router.get(
  "/users/search",
  authMiddleware,
  roleMiddleware("ADMIN"),
  searchUsers
);

router.get(
  "/users/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getUserById
);



router.post(
  "/stores",
  authMiddleware,
  roleMiddleware("ADMIN"),
  createStore
);

router.get(
  "/stores",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAllStores
);

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getDashboard
);

router.get(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAllUsers
);

module.exports = router;