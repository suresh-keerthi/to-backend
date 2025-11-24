import { Router } from "express";
import * as authController from "../controllers/auth.js"
import { proctect } from "../middlewares/auth.js";


const router = Router();


router.post("/api/auth/register",authController.register);

router.post("/api/auth/login", authController.login);

router.get("/api/auth/me",proctect,authController.getUser);

export default router;