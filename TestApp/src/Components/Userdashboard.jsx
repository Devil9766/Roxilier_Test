import React, { useState } from "react";
import "./Userdashboard.css";
import { useAuth } from "./Context/AuthContext";
import { useEffect } from "react";
import api from "./api.js";

export default function Userdashboard(){

    const{user , loading} = useAuth();
    const [openForm , setOpenForm] = useState(false);
    const [error , setError] = useState("");
    const [changePassword , setChangePassword] = useState({
            old_password : "",
            new_password : "",
            confirm_new_password: ""
        });
    const [storeList , setStoreList] = useState([]);
    const [data, setData] = useState({
        store_id :"",
        rating : ""
    });
    const [rateForm , setRateForm] = useState(false);
    const [isEditing , setIsEditing] = useState(false);
    const [filteredStores, setFilteredStores] = useState([]);
    const [filterText, setFilterText] = useState("");


    useEffect(()=>{
        const fetchStores = async()=>{
            try {
            const result = await api.get("/api/store/list/userRating");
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
    },[])

    useEffect(()=>{
        const timer = setTimeout(()=>{
            if(!filterText){
                setFilteredStores(storeList);
            }else{
                const value = filterText.toLowerCase();
                const newList = storeList.filter((s)=> s.store_name.toLowerCase().includes(value) || s.store_address.toLowerCase().includes(value) );
                setFilteredStores(newList);
            }
        } , 300);

        return()=> clearTimeout(timer);
    }, [filterText, storeList]);

    const handleChange = (e)=>{
        const {name , value} = e.target;
        setChangePassword(prev => ({...prev , [name] : value}));
    }
    const handleRateChange = (e)=>{
        const {name , value} = e.target;
        setData(prev => ({...prev , [name] : value}));
    }
    const handleFilter = (e) =>{
        setFilterText(e.target.value);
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

    const handleEdit = (item)=>{
        setData({
            store_id : item.store_id,
            rating : item.user_rating
        });
        setIsEditing(true);
        setRateForm(item.store_id);
    }

    const handleAdd = (item)=>{
        setData({
            store_id : item.store_id,
            rating : ""
        });
        setIsEditing(false);
        setRateForm(item.store_id);
    }

    const handleEditSubmit = async(e)=>{
        try {
            await api.put(`/api/rating/${data.store_id}` , data);
            setRateForm(null);
        } catch (error) {
            if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not delete store due to server problem");
                }
        }
    }

    const handleAddSubmit = async(e)=>{
        try {
            await api.post(`/api/rating/${data.store_id}` , data);
            setRateForm(null);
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
        <div className="user-dashboard">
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
            <div className="user-content">
                <div className="store-list-con">
                    <h2>StoreList: </h2>
                    <div className="search-block">
                        <p>Search: </p>
                        <input className="search-box" type="text" value={filterText} placeholder="search stores" onChange={handleFilter}  />
                    </div>
                    <div className="store-list">
                        {filteredStores.map((item , index)=>(
                        <div key={index} className="card-container">
                            <h3>{item.store_name}</h3>
                            <p>Store id : {item.store_id}</p>
                            <p>Address : {item.store_address}</p>
                            <p>Average Rating : {item.avg_rating}</p>
                            <p>Your Rating : {item.user_rating ? item.user_rating : "not given"}</p>
                            {item.user_rating ? <button onClick={()=>{handleEdit(item);}}>Edit Rating</button> 
                                : <button onClick={()=>{setData({store_id: "", rating:""}); handleAdd(item); setIsEditing(false)}}>Add Rating</button>
                                }
                                {rateForm ===item.store_id && 
                                    <div className="rate-form">
                                        <p>{isEditing? "Edit Rating" : "Add Rating"}</p>
                                        <form onSubmit={isEditing? handleEditSubmit:handleAddSubmit}>
                                            <input type="number" name="store_id" value={data.store_id} readOnly/>
                                            <label htmlFor="Rating">Rating</label>
                                            <input type="number" max={5} min={1} name="rating" id="Rating" value={data.rating} onChange={handleRateChange} />
                                            <p>Max range 1 - 5</p>
                                            <button type="submit"> {isEditing ? "update" : "Add"}</button>
                                        </form>
                                        <button onClick={()=>setRateForm(null)}>Close</button>
                                    </div>
                                }
                        </div>
                        ))}
                    </div>
                </div>
            </div>
        </div> 
    )
}