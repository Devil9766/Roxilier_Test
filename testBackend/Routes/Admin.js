import express from "express"
import VerifyToken from "../Middlewares/VerifyToken.js";
import { addUser, Dashboard, deleteStore, deleteUser, editUser, getStores, getUsers } from "../Controllers/AdminController.js";
import { addStore, editStore } from "../Controllers/StoreController.js";

const router = express.Router();

router.get("/admin/stats" , VerifyToken, Dashboard);

router.get("/admin/users" , VerifyToken, getUsers);

router.post("/admin/users" , VerifyToken, addUser);

router.put("/admin/users/:id" , VerifyToken, editUser);

router.get("/admin/stores" , VerifyToken , getStores);

router.post("/admin/stores" , VerifyToken , addStore);

router.put("/admin/stores/:id" , VerifyToken , editStore);

router.delete("/admin/users/:id" , VerifyToken, deleteUser);

router.delete("/admin/stores/:id" , VerifyToken , deleteStore);

export default router;