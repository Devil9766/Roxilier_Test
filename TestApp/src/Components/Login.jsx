import React from "react";
import "./Login.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./Context/AuthContext";
import api from "./api";


export default function Login(){
    const [ data , setData] = useState({
        email: "",
        password : "",
    })
    const [error , setError] = useState("");
    const [loading , setLoading] = useState();
    const nav = useNavigate();

    const handleChange = (e)=>{
        const {name , value} = e.target;
        setData(prev => ({...prev , [name] : value}));
    }
    const {setUser}  =useAuth();
    const handleSubmit = async(e)=>{
        e.preventDefault();
        if(!data.email){
            setError("Email is required");
            return;
        }else if(!data.password){
            setError("Password is required");
            return;
        }
        try {
            setLoading(true);
            const res = await api.post("/api/auth/login", data);
            setError("");
            const profile = await api.get("/api/profile");
            setUser(profile.data[0]);
            const role = profile.data[0].role;
            if(role === "user")nav("/user-dashboard");
            if(role === "admin")nav("/admin-dashboard");
            if(role === "owner")nav("/owner-dashboard");
            setLoading(false);          
        } catch (error) {
            setLoading(false)
            if(error.response?.data?.message){
                setError(error.response.data.message)
            }else{
                setError("cannot login due to server error");
            }
        }
    }
    return(
        <section className="login-cont">
            <div className="login-info">
                <h1>Login</h1>
                <form className="login-inputs" onSubmit={handleSubmit}>
                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" onChange={handleChange} value={data.email} />
                    <label htmlFor="password">Password</label>
                    <input type="password" onChange={handleChange} id="password" name="password" value={data.password}/>
                    <input type="submit" value={loading? "Logging in..." : "Login"}/>
                </form>
                <span style={{color: "red"}}>{error}</span>
                <p>Don't have an account? <Link to="/signup"><span>Sign up </span></Link>here!!</p>
            </div>
        </section>
    )
}