import { Router } from "express";
import {
  currentUserController,
  requestOtpController,
  signupController,
  signinController,
} from "../controllers/authControllers.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router: Router = Router();

router.post("/request-otp", requestOtpController);
router.post("/signup", signupController);
router.post("/signin", signinController);
router.get("/me", authMiddleware, currentUserController);

export default router;
