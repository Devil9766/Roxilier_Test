import express from "express";
import { handleLogin } from "../Controllers/LoginController.js";

const router = express.Router();

router.post("/auth/login" , handleLogin);

export default router;