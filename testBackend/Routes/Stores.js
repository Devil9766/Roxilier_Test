import express from "express";
import VerifyToken from "../Middlewares/VerifyToken.js";
import { getOwnerStores } from "../Controllers/StoreController.js";

const router = express.Router();
router.get("/ownerStores", VerifyToken , getOwnerStores );

export default router;