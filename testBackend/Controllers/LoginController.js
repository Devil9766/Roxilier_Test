import jwt from "jsonwebtoken";
import db from "../db.js";
import dotenv from "dotenv";

dotenv.config();
export const handleLogin = async(req , res) =>{
    const {email , password} = req.body;
    if(!email || !password){
       return res.status(401).json({message : "credentials are missing"});
    }
    try {
        const [row] = await db.execute("Select * from users where email = ? and password = ?" , [email , password]);
        if(row.length === 0){
            res.status(401).json({message : "invalid email and password."})
        }
        const user = row[0];
        const token = jwt.sign({id : user.id , email : user.email , role : user.role , name : user.name } , process.env.JWT_SECRET, {
            expiresIn : "1h"
        })
        res.cookie("token" , token , {
        httpOnly : true,
        secure : true,
        sameSite : "none",
        maxAge : 60*60*1000
        })
        res.status(200).json({message : "Login Successful"});
    } catch (error) {
        console.log(error);
        res.status(500).json({message :" Internal server error"});
    }
}
