import { Router } from "express";
import { signin, signup, singOut } from "../controllers/auth.controller.js";

const router = Router()
router.post('/signup',signup)
router.post('/signin',signin)
router.get('/signout',singOut)
export default router