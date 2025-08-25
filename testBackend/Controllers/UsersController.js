import db from "../db.js";

export const getRatedUserList = async(req , res) =>{
    try{
        const [row] = await db.execute("SELECT u.id AS user_id, u.name AS user_name, u.address, u.email, s.store_id, s.store_name, IFNULL(r.rating, 0) AS rating FROM users u LEFT JOIN ratings r ON u.id = r.user_id LEFT JOIN stores s ON r.store_id = s.store_id WHERE s.owner_id = ? ORDER BY u.id;", [req.user.id])
        if(row.length === 0){
            return res.status(403).json({message : "no rated users  found"});
        }
        res.send(row);
    } catch (error) {
        console.log(error);
        res.status(501).json({message : "internal database error"});
}
}

export const getStoresWithUserRating = async(req , res)=>{
    try {
        const [row] = await db.execute("SELECT s.store_id, s.store_name, s.store_address, IFNULL(AVG(r.rating),0) AS avg_rating, (SELECT rating FROM ratings WHERE ratings.store_id=s.store_id AND ratings.user_id=? LIMIT 1) AS user_rating FROM stores s LEFT JOIN ratings r ON s.store_id=r.store_id GROUP BY s.store_id,s.store_name,s.store_address;", [req.user.id]);
        if(row.length ===0){
            return res.status(200).json([]);
        }
        res.send(row);
    } catch (error) {
        console.log(error);
        return res.status(500).json({message : "database error"});
    }
}

export const addRating = async(req , res)=>{
    const store_id = req.params.id;
    const{rating} = req.body;
    if(!rating){
        return res.status(403).json({message: "user rating is required"})
    }
    try {
         await db.execute("insert into ratings (store_id , user_id , rating) values(?,?,?)",[store_id , req.user.id, rating]);
        res.status(200).json({message:"rating added successfully"});
    } catch (error) {
        console.log(error)
        return res.status(500).json({message : "internal database error"});
    }
}

export const editRating = async(req , res)=>{
    const store_id = req.params.id;
    const{rating} = req.body;
    if(!rating){
        return res.status(403).json({message: "user rating is required"})
    }
    try {
         await db.execute("Update ratings set rating = ? where store_id=? and user_id=?",[ rating ,store_id , req.user.id]);
        res.status(200).json({message:"rating edited successfully"});
    } catch (error) {
        console.log(error)
        return res.status(500).json({message : "internal database error"});
    }
}