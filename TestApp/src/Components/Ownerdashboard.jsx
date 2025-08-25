import React , {useState, useEffect } from "react";
import { useAuth } from "./Context/AuthContext";
import api from "./api.js";
import "./Ownerdashboard.css";


export default function Ownerdashboard(){
    const{user , loading} = useAuth();
    const [changePassword , setChangePassword] = useState({
        old_password : "",
        new_password : "",
        confirm_new_password: ""
    })
    const [error , setError] = useState("");
    const [ storeList , setStoreList] = useState([]);
    const [ userList , setUserList] = useState([]);
    const [openForm , setOpenForm] = useState(false);

    useEffect(()=>{
        const fetchStores = async()=>{
            try {
            const result = await api.get("/api/ownerStores");
            setStoreList(result.data);
        } catch (error) {
            if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not get store list due to server problem");
                }
        }
        }
        fetchStores();

        const fetchUsers = async()=>{
            try {
            const result = await api.get("/api/ratedUsers");
            setUserList(result.data);
        } catch (error) {
            if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not get store list due to server problem");
                }
        }
        }
        fetchStores();
        fetchUsers();
    }, [])

    const handleChange = (e)=>{
        const {name , value} = e.target;
        setChangePassword(prev => ({...prev , [name] : value}));
    }
    const handlePassword = async(e)=>{
        e.preventDefault();
        if(!changePassword.old_password){
            setError("Old password is needed")
            return;
        }else if(!changePassword.confirm_new_password){
            setError("new password is needed")
            return;
        }else if(changePassword.new_password != changePassword.confirm_new_password){
            setError("new password does not match");
            return;
        }
        if(!window.confirm("Are you sure you want to change password"))return;
        try {
            setError("")
            await api.post("/api/password" , changePassword);
            setError("Password changed successfully");
            setTimeout(() => {
                setOpenForm(false);
            }, 3000);
            setChangePassword({
                old_password :"",
                new_password:"",
                confirm_new_password :""
            });
        } catch (error) {
            if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not delete store due to server problem");
                }
        }
    }
    if(loading)return<p>Loading...</p>
    return (
        <div className="owner-dashboard">
            <div className="top-part">
                <h1>Welcome back {user.name}</h1>
                <button onClick={()=>setOpenForm(true)}>Change Password</button>
                {openForm &&<div className="overlay">
                                <div className="overlay-content">
                                    <h2>Change Password</h2>
                                    <form onSubmit={handlePassword}>
                                        <label htmlFor="old-p">Old Password</label>
                                        <input type="password" id="old_p" name="old_password" value={changePassword.old_password}  onChange={handleChange}/>
                                        <label htmlFor="new-p">New Password</label>
                                        <input type="password" id="new_p" name="new_password" value={changePassword.new_password}  onChange={handleChange}/>
                                        <label htmlFor="c-new-p">Confirm New Password</label>
                                        <input type="password" id="c-new_p" name="confirm_new_password" value={changePassword.confirm_new_password}  onChange={handleChange}/>
                                        <input type="submit" value="Submit"/>
                                    </form>
                                    <span className="error" style={{color : "red"}}>{error}</span>
                                    <button onClick={()=>setOpenForm(false)}>Close</button>
                                </div>
                            </div>
                }
            </div>
            <div className="main-part">
                <div className="store-list-con">
                    <h2>StoreList: </h2>
                    <div className="store-list">
                        {storeList.map((item , index)=>(
                        <div key={index} className="card-container">
                            <h3>{item.store_name}</h3>
                            <p>Store id : {item.store_id}</p>
                            <p>Address : {item.store_address}</p>
                            <p>Average Rating : {item.avg_rating}</p>
                        </div>
                        ))}
                    </div>
                </div>
                <div className="user-list-con">
                    <h2>User Rating List: </h2>
                    <div className="user-list">
                        <table border={1}>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Address</th>
                                    <th>Email</th>
                                    <th>Store</th>
                                    <th>User Rating</th>
                                </tr>
                            </thead>
                            <tbody>
                                {userList.map((item , index)=>(
                                    <tr key={index}>
                                        <td>{item.user_name}</td>
                                        <td>{item.address}</td>
                                        <td>{item.store_name}</td>
                                        <td>{item.email}</td>
                                        <td>{item.rating}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            
        </div>
    )
}