import express from "express"
import { handleSignUp } from "../Controllers/SignUpController.js"

const router  = express.Router()

router.post("/auth/signup" , handleSignUp);

export default router;