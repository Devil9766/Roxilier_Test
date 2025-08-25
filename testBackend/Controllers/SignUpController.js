import db from "../db.js";

export const handleSignUp = async(req , res)=>{
    const{name , address , email , password , role} = req.body;
    if(!name || !address || !email || !password || !role){
        return res.status(400).json({message : "All fields are required"});
    }
    try {
        const [row] = await db.execute("select * from users where email = ?", [email]);
        if(row.length > 0){
            return res.status(409).json({message : "user already exists"});
        }
        await db.execute("INSERT INTO users(name , address , email, password , role) values(?, ?,?,?,?)" ,[name,address,email,password , role])
        return res.status(201).json({message : "user created successfully"});
    } catch (error) {
        console.log(error)
        return res.status(500).json({message : "internal database error"});
    }
}