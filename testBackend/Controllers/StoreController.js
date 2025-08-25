import db from "../db.js";

export const addStore = async(req , res)=>{
    try {
        const{store_name, store_address, owner_id} = req.body;
        if(!store_name || !store_address || !owner_id ){
            return res.status(401).json({message : "credentials missing"});
        }
        await db.execute("Insert into stores(store_name , store_address, owner_id) values(?,?,?)",[store_name, store_address, owner_id] );
        res.status(201).json({message : "successfully added"});
    } catch (error) {
        console.log(error);
        res.status(501).json({message : "internal database error"});
    }
}

export const editStore = async(req , res)=>{
    try {
        const store_id = req.params.id;
        console.log(store_id);
        const{store_name, store_address, owner_id} = req.body;
        if(!store_name || !store_address || !owner_id ){
            return res.status(401).json({message : "credentials missing"});
        }
        await db.execute("Update  stores set store_name=? , store_address=?, owner_id=? where store_id = ?",[store_name, store_address, owner_id ,store_id] );
        res.status(201).json({message : "successfully updated"});
    } catch (error) {
        console.log(error);
        res.status(501).json({message : "internal database error"});
    }
}

export const getOwnerStores = async(req , res)=>{
    try {
        const [row] = await db.execute("select s.store_id ,s.store_name , s.store_address , ifnull(Avg(r.rating) , 0) as avg_rating  from stores s left join ratings r on s.store_id = r.store_id where s.owner_id = ? group by s.store_id, s.store_name ", [req.user.id]);
        if(row.length === 0){
            return res.status(403).json({message : "no stores found"});
        }
        res.send(row);
    } catch (error) {
        console.log(error);
        res.status(501).json({message : "internal database error"});
    }
}