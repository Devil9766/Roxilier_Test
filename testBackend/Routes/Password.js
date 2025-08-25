import express from "express"
import VerifyToken from "../Middlewares/VerifyToken.js"
import { changePassword } from "../Controllers/PasswordController.js";

const router = express.Router();

router.post("/password",VerifyToken , changePassword);

export default router;