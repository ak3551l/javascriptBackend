import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";

// const userRouter = Router();

const router = Router();

router.route("/register").post(registerUser);

export default router;