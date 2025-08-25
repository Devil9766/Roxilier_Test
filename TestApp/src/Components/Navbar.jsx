import React, { useState, useEffect } from "react";
import {useNavigate , Link} from "react-router-dom";
import "./Navbar.css";
import { useAuth } from "./Context/AuthContext";
import api from "./api";

export default function Navbar(){
    const[userRole , setUserRole] = useState();
    const nav = useNavigate();
    const{user , setUser , loading} = useAuth();
    const isLoggedIn = user? true : false;

    useEffect(() => {
    if (user) {
        setUserRole(user.role);
    } else {
        setUserRole(null);
    }
    }, [user]);

    const handleLogout = async()=>{
        try {
            await api.post("/api/logout"); 
            setUser(null);
            setUserRole(null);
            nav("/")
        } catch (error) {
            setUser(null);
            setUserRole(null);
        }
    }
    if(loading) return<p>Loading...</p>
    return(
        <div className="navBar">
            <Link className="link" to="/">Test</Link>
            {userRole === "user" && <Link className="link" to="/user-dashboard">User-Dashboard</Link>}
            {userRole === "owner" && <Link className="link" to="/owner-dashboard">Owner-Dashboard</Link>}
            {userRole === "admin" && <Link className="link" to="/admin-dashboard">Admin-Dashboard</Link>}
            {isLoggedIn ? 
                <button className="link" onClick={handleLogout}>Logout</button>
                :<Link className="link" to="/login">Login</Link>}
        </div>
    )
}