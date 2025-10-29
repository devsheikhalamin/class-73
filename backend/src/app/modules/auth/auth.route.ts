import { Router } from "express";
import { authController } from "./auth.controller.js";


const router = Router();

router.post('/login', authController.login);
router.get('/me', authController.me);
router.get('/logout', authController.logout);
router.post('/send-otp', authController.sendOtp);

export const authRoute = router;