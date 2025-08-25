import db from "../db.js";

export const changePassword = async(req , res)=>{
    try {
        const {old_password , new_password} = req.body;
    const [match] = await db.execute("Select * from users where password = ? and id = ?" , [old_password , req.user.id]);
    if(match.length === 0){
       return res.status(403).json({message: "old password does not match.."});
    }
    await db.execute("Update users set password = ? where id =? " , [new_password , req.user.id]);
    res.status(200).json("successfully changed the password");
    } catch (error) {
        console.log(error);
        return res.status(500).json({message : "internal database error"});
    }
}