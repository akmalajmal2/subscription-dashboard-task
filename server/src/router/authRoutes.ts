import express from "express";
const router = express.Router();
// const limiter = require("../middlewares/rateLimiter");
import limiter from "../middlewares/rateLimiter";
// const {
//   register,
//   login,
//   logout,
//   refreshToken,
// } = require("../controller/authController");

import {
  register,
  login,
  logout,
  refreshToken,
} from "../controller/authController";

router.post("/register", register);
router.post("/login", limiter, login);
router.post("/logout", limiter, logout);
router.get("/refresh-token", refreshToken);

export default router;
