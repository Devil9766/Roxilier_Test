import React, { useEffect, useState } from "react";
import api from "./api";
import "./Admindashboard.css";
import { useAuth } from "./Context/AuthContext";

export default function Admindashboard(){
    const[stats , setStats] = useState({});
    const{ user , loading} = useAuth();
    const [storeData , setStoreData] = useState({
        store_id: "",
        store_name : "",
        store_address:"",
        owner_id : ""
    });
    const[openStoreForm , setOpenStoreForm] = useState(false);
    const [storeList , setStoreList] = useState([]);
    const [isEditingStore , setIsEditingStore] = useState(false);

    const[userData , setUserData] = useState({
        id: "",
        name: "",
        address : "",
        email : "",
        password : "",
        role : ""
    })
    const[openUserForm , setOpenUserForm] = useState(false);
    const [userList , setUserList] = useState([]);
    const [ isEditingUser , setIsEditingUser] = useState(false);
    const [error , setError] = useState("");

    useEffect(()=>{
        const fetchUsers = async()=>{
            try {
            const result = await api.get("/api/admin/users");
            setUserList(result.data);
        } catch (error) {
            if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not get user list due to server problem");
                }
        }
        }

        const fetchStores = async()=>{
            try {
            const result = await api.get("/api/admin/stores");
            setStoreList(result.data);
        } catch (error) {
            if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not get store list due to server problem");
                }
        }
        }

        const fetchStats = async()=>{
            try {
                const result = await api.get("/api/admin/stats")
                setStats(result.data);
            } catch (error) {
                if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not get stats due to server problem");
                }
            }
        }

        fetchUsers();
        fetchStores();
        fetchStats();
        
    }, []);

    const handleUserChange = (e)=>{
        const {name , value} = e.target;
        setUserData(prev =>({...prev , [name] : value }));
    };

    const handleStoreChange = (e)=>{
        const {name , value} = e.target;
        setStoreData(prev =>({...prev , [name] : value }));
    };

    const handleUserAdd = async()=>{
        try {
             setError(" ");
            await api.post("/api/admin/users" , userData);
            setOpenStoreForm(false);
        } catch (error) {
            if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not create User due to server problem");
                }
        }
    }

    const handleStoreAdd = async()=>{
        try {
             setError(" ");
            await api.post("/api/admin/stores" , storeData);
            setOpenStoreForm(false);
        } catch (error) {
            if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not create store due to server problem");
                }
        }
    }

    const handleUserEdit = (item)=>{
        setUserData({
            id : item.id,
            name: item.name,
            address : item.address,
            email : item.email,
            password : item.password,
            role : item.role
        })
        setIsEditingUser(true);
        setOpenUserForm(true);
    }

    const handleStoreEdit = (item)=>{
            setStoreData({
                store_id : item.store_id,
                store_name : item.store_name,
                store_address : item.store_address,
                owner_id : item.owner_id
            })
            setIsEditingStore(true);
            setOpenStoreForm(true);
    }

    const handleUserUpdate = async()=>{
         try {
             setError(" ");
            await api.put(`/api/admin/users/${userData.id}` , userData);
            setOpenStoreForm(false);
        } catch (error) {
            if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not update user due to server problem");
                }
        }
    }

    const handleStoreUpdate = async()=>{
        try {
             setError(" ");
            await api.put(`/api/admin/stores/${storeData.store_id}` , storeData);
            setOpenStoreForm(false);
        } catch (error) {
            if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not update store due to server problem");
                }
        }
    }

    const handleUserDelete = async(id)=>{
        try {
             setError(" ");
            await api.delete(`/api/admin/users/${id}`);
            setUserList((prev) => prev.filter((u)=>u.id!==id));
            fetchStores();
        } catch (error) {
             if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not update store due to server problem");
                }
        }
    }

    const handleStoreDelete = async(id)=>{
        try {
            await api.delete(`/api/admin/stores/${id}`);
            setError(" ")
            setStoreList((prev) => prev.filter((s)=>s.store_id!==id));
        } catch (error) {
             if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not delete store due to server problem");
                }
        }
    }
    if(loading)return <p>Loading...</p>
    return (
        <div className="main-container">
            <h2>Welcome back {user.name}</h2>
            <div className="widgets">
                <div className="user-count">
                    <h3>Total Users</h3>
                    <p>{stats.user_count}</p>
                </div>
                <div className="store-count">
                    <h3>Total Stores</h3>
                    <p>{stats.store_count}</p>
                </div>
                <div className="rating-count">
                    <h3>Total Ratings</h3>
                    <p>{stats.total_ratings}</p>
                </div>
            </div>
            <div className="users-section">
                <h1>Users Section: -</h1>
                <button onClick={()=>{
                    setIsEditingUser(false);
                    setUserData({
                        name: "",
                        address : "",
                        email : "",
                        password : "",
                        role : ""
                    });
                    setOpenUserForm(true);
                    setError("");}}>Add User</button>
                <table border={1}>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Address</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Password</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {userList.map((item  , index)=>(
                            <tr key={index}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.address}</td>
                                <td>{item.email}</td>
                                <td>{item.role}</td>
                                <td>{item.password}</td>
                                <td><button onClick={()=>{handleUserEdit(item); setError("");}}>Edit</button><button onClick={()=>handleUserDelete(item.id)}>Delete</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {openUserForm &&
                    <div className="edit-overlay">
                        <div className="overlay-content">
                            <h2>{isEditingUser ? "Edit User" : "Add User "}</h2>
                            <form onSubmit={isEditingUser ? handleUserUpdate : handleUserAdd} >
                                {isEditingUser && 
                                <>
                                <label htmlFor="id">Id</label>
                                <input type="number" readOnly name="id" value={userData.id}/>
                                </>
                                }
                                <label htmlFor="name">Name</label>
                                <input type="text" id="name" required onChange={handleUserChange} name="name" value={userData.name} minLength="20" maxLength="60" />
                                <span className="input-rules">length 20-60 characters only</span>
                                <label htmlFor="address" >Address</label>
                                <textarea name="address" required id="address" rows="3" maxLength="400" onChange={handleUserChange} value={userData.address}></textarea>
                                <span className="input-rules">max 400 characters</span>
                                <label htmlFor="email">Email</label>
                                <input type="email" name="email" id="email" onChange={handleUserChange} value={userData.email} />
                                <label htmlFor="password">Password</label>
                                <input type="password" onChange={handleUserChange} id="password" name="password" value={userData.password}/>
                                <span className="input-rules">max 8-16 characters</span>
                                <label htmlFor="role">Role</label>
                                <select name="role" id="role" value={userData.role} onChange={handleUserChange}>
                                    <option value="">----</option>
                                    <option value="user">user</option>
                                    <option value="owner">owner</option>
                                    <option value="admin">admin</option>
                                </select>
                                <button type="submit"> {isEditingUser? "Update User" : "Add User"}</button>
                                <button onClick={()=>setOpenUserForm(false)}>Close</button>
                            </form>

                        </div>
                    </div>
                }
            </div>
             <div className="stores-section">
                <h1>Stores Section: -</h1>
                <button onClick={()=>{
                    setIsEditingStore(false);
                    setStoreData({store_name : "", store_address: "", owner_id : ""});
                    setOpenStoreForm(true);
                    setError("");}}>Add Store</button>
                <table border={1}>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Store Name</th>
                            <th>Store Address</th>
                            <th>Owner_id</th>
                            <th>Average Rating</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {storeList.map((item  , index)=>(
                            <tr key={index}>
                                <td>{item.store_id}</td>
                                <td>{item.store_name}</td>
                                <td>{item.store_address}</td>
                                <td>{item.owner_id}</td>
                                <td>{item.avg_rating}</td>
                                <td><button onClick={()=>{handleStoreEdit(item) ; setError("");}}>Edit</button><button onClick={()=>handleStoreDelete(item.store_id)}>Delete</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {openStoreForm &&
                    <div className="edit-overlay">
                        <div className="overlay-content">
                            <h2>{isEditingStore ? "Edit Store" : "Add Store "}</h2>
                            <form onSubmit={isEditingStore ? handleStoreUpdate : handleStoreAdd} >
                                <label htmlFor="store_name">Store Name</label>
                                <input type="text" id="store_name" onChange={handleStoreChange} name="store_name" value={storeData.store_name} />
                                <label htmlFor="store_address">Store Address</label>
                                <input type="text" id="store_address" onChange={handleStoreChange} name="store_address" value={storeData.store_address} />
                                <label htmlFor="owner_id">Owner Id</label>
                                <input type="int" id="owner_id" onChange={handleStoreChange} name="owner_id" value={storeData.owner_id}/>
                                <button type="submit"> {isEditingStore? "Update Store" : "Add Store"}</button>
                                <button onClick={()=>setOpenStoreForm(false)}>Close</button>
                            </form>

                        </div>
                    </div>
                }
            </div>
            <span className="error" style={{color : "red"}}>{error}</span>
        </div>
    )
}