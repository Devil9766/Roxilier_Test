import db from "../db.js";

export const getUsers = async(req , res)=>{
    try {
        const [row] = await db.execute("select * from users");
        if(row.length ===0){
            return res.status(404).json({message : "empty table"});
        }
        res.send(row);
    } catch (error) {
        console.log(error);
        return res.status(500).json({message : "database error"});
    }
}

export const getStores = async(req , res)=>{
    try {
        const [row] = await db.execute(`SELECT 
        s.store_id, 
        s.store_name, 
        s.store_address, 
        s.owner_id, 
        IFNUll(AVG(r.rating), 0) AS avg_rating
        FROM stores s
        LEFT JOIN ratings r ON s.store_id = r.store_id
        GROUP BY s.store_id;`);
        if(row.length ===0){
            return res.status(200).json([]);
        }
        res.send(row);
    } catch (error) {
        console.log(error);
        return res.status(500).json({message : "database error"});
    }
}

export const addUser = async(req , res)=>{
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

export const editUser = async(req , res)=>{
    const id = req.params.id;
    const{name , address , email , password , role} = req.body;
    if(!name || !address || !email || !password || !role){
        return res.status(400).json({message : "All fields are required"});
    }
    try {
        await db.execute("Update users set name = ? , address=?, email=?, password=? , role=? where id =?" ,[name,address,email,password , role , id])
        return res.status(201).json({message : "user updated successfully"});
    } catch (error) {
        console.log(error)
        return res.status(500).json({message : "internal database error"});
    }
}

export const Dashboard = async(req , res) =>{
    try {
        const [row] = await db.execute(
            `SELECT (SELECT COUNT(*) FROM USERS) AS user_count,
             (Select count(*) from stores) as store_count,
             (Select count(*) from ratings) as total_ratings`)
        if(row.length === 0){
            return res.status(400).json({message : "All tables are empty"});
        }
        res.send(row[0]);
    } catch (error) {
         console.log(error)
        return res.status(500).json({message : "internal database error"});
    }
}

export const deleteUser = async(req , res)=>{
    const id = req.params.id;
    try {
        const [row] = await db.execute("select * from users where id = ?",[id]);
        if(row[0].role === "admin"){
            const [admins]= await db.execute("Select count(*) as count from users where role =?",["admin"]);
            if(admins[0].count<=1){
                return res.status(401).json({message : "can't delete the only admin!!!"})
            }
        }
        await db.execute("Delete from users where id = ? ", [id]);
        res.status(200).json({message:"successfully deleted"});
    } catch (error) {
        console.log(error)
        return res.status(500).json({message : "internal database error"});
    }
}

export const deleteStore = async(req , res)=>{
    const id = req.params.id;
    try {
        await db.execute("Delete from stores where store_id = ? ", [id]);
        res.status(200).json({message:"successfully deleted"});
    } catch (error) {
        console.log(error)
        return res.status(500).json({message : "internal database error"});
    }
}

