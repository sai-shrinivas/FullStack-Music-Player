import express from "express";
import {
  login,
  signup,
  getMe,
  forgotPassword,
  resetPassword,
  editProfile,
} from "../controllers/authController.js";
const router = express.Router(); // create a router instance
import { protect } from "../middleware/authMiddleware.js";

router.post("/signup", signup); // define the signup route
router.post("/login", login); // define the login route
router.get("/me", protect, getMe); // define the protected route
router.post("/forgot-password", forgotPassword); // define the forgot password route
router.post("/reset-password/:token", resetPassword); // define the reset password route
router.patch("/profile", protect, editProfile); // define the edit profile route

export default router; // export the router as the default export
