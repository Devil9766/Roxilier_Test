import React from "react";
import api from "./api.js";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./SignUp.css";

export default function SignUp(){
    const nav = useNavigate();
    const [data , setData] = useState({
        name: "",
        address : "",
        email : "",
        password : "",
        confirmPassword : "",
        role : ""
    })
    const[saving , setSaving] = useState();
    const[error , setError] = useState("");

    const handleChange = (e)=>{
        const {name , value} = e.target;
        setData(prev =>({...prev  , [name] : value}));
    }


    const handleSubmit = async(e)=>{
        e.preventDefault();
        if(!data.name){
            setError("Fullname  is required");
            return;
        }else if(!data.address){
            setError("Address is required");
            return;
        }else if(!data.email){
            setError("Email is required");
            return;
        }else if((!data.password)){
            setError("Password is required");
            return;
        }else if(data.password != data.confirmPassword){
            setError("Password does not match.")
            return;
        }else if(!data.role){
            setError("Role is required");
            return;
        }else{
            try {
                setSaving(true);
                const response = await api.post("/api/auth/signup" , data);
                console.log(response.data);
                setData(
                    {
                    name: "",
                    address : "",
                    email : "",
                    password : "",
                    confirmPassword : "",
                    role : ""
                })
                nav("/login");
                setSaving(false);
            } catch (error) {
                if(error?.response?.data?.message){
                    setError(error.response.data.message);
                }else{
                    setError("could not create user due to server problem");
                }
                setSaving(false);
            }
        }
    }
    return(
        <section className="signUp-cont">
            <div className="signUp-info">
                <h1>Sign Up</h1>
                <form className="signUp-inputs" onSubmit={handleSubmit}>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" required onChange={handleChange} name="name" value={data.name} minLength="20" maxLength="60" />
                    <span className="input-rules">length 20-60 characters only</span>
                    <label htmlFor="address" >Address</label>
                    <textarea name="address" required id="address" rows="3" maxLength="400" onChange={handleChange} value={data.address}></textarea>
                    <span className="input-rules">max 400 characters</span>
                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" onChange={handleChange} value={data.email} />
                    <label htmlFor="password">Password</label>
                    <input type="password" onChange={handleChange} id="password" name="password" value={data.password}/>
                    <span className="input-rules">max 8-16 characters</span>
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input type="password" onChange={handleChange} id="confirmPassword" name="confirmPassword" value={data.confirmPassword}/>
                    <span className="input-rules">max 8-16 characters</span>
                    <label htmlFor="role">Role</label>
                    <select name="role" id="role" onChange={handleChange}>
                        <option value="">----</option>
                        <option value="user">user</option>
                        <option value="owner">owner</option>
                    </select>
                    <input type="submit" value={saving? "Submitting..." : "Submit"}/>
                </form>
                <span style={{color: "red"}}>{error}</span>
                <p>Already have an account? <Link to="/login"><span>Login </span></Link>here!!</p>
            </div>
        </section>
    )
}