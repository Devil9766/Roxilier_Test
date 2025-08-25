import bodyParser from "body-parser";
import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";
import jwt from "jsonwebtoken";
import SignUp from "./Routes/SignUp.js"
import Login from "./Routes/Login.js"
import VerifyToken from "./Middlewares/VerifyToken.js";
import db from "./db.js";
import Admin from "./Routes/Admin.js"
import Password from "./Routes/Password.js"
import Stores from "./Routes/Stores.js"
import Users from "./Routes/Users.js"

const PORT = process.env.PORT;
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({extended: true}));
dotenv.config();

app.use(cors({
    origin : "http://localhost:5173",
    credentials : true
}))

app.use("/api" , SignUp );
app.use("/api" , Login);

app.get("/api/profile" , VerifyToken, async(req , res) =>{
    if(!req.user){
        return res.status(401).json({message : "Unauthorized access"});
    }
    try {
        const [row] = await db.execute("SELECT id, name, email, role FROM users WHERE id = ?", [req.user.id]);
    if(row.length === 0){
        return res.status(404).json({message : "User not found"});
    }
    res.json(row);
    } catch (error) {
        console.log(error);
        res.status(500).json({message :"database error"});
    }
    
})

app.use("/api" , Admin);

app.use("/api" , Password);

app.use("/api" , Stores);

app.use("/api" , Users);

app.post("/api/logout" ,VerifyToken, (req , res)=>{
    res.clearCookie("token" , {
        httpOnly : true,
        secure : true,
        sameSite: "none" , 
        path :"/"
    });
    res.status(200).json({ message: "Logged out successfully" });
})

app.listen(PORT , ()=>{
    console.log(`server started successfully on port ${PORT}`);
})