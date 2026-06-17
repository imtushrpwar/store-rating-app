const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const {
  getStores,
  searchStores
} = require("../controllers/storeController");

router.get(
  "/",
  authMiddleware,
  getStores
);

router.get(
  "/search",
  authMiddleware,
  searchStores
);

module.exports = router;