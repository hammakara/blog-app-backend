import { Router } from "express";
import { signin, signup, singOut } from "../controllers/auth.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = Router()
router.post('/signup',signup)
router.post('/signin',signin)
router.get('/signout',protect,singOut)
export default router
