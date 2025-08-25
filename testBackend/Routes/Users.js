import express from "express"
import VerifyToken from "../Middlewares/VerifyToken.js"
import { addRating, editRating, getRatedUserList, getStoresWithUserRating } from "../Controllers/UsersController.js";

const router = express.Router();

router.get("/ratedUsers" , VerifyToken, getRatedUserList);

router.get("/store/list/userRating" , VerifyToken, getStoresWithUserRating);

router.post("/rating/:id" , VerifyToken, addRating)

router.put("/rating/:id" , VerifyToken, editRating)

export default router;