import React from "react";
import { createContext } from "react";
import api from "../api";
import { useEffect,useContext,useState } from "react";
import { useNavigate } from "react-router-dom";


const AuthContext = createContext();

export const AuthProvider= ({children})=>{
    const nav = useNavigate()
    const [user , setUser] = useState(null);
    const [loading , setLoading] = useState(true);

    useEffect(()=>{
        const fetchProfile = async()=>{
            try {
                const res = await api.get("/api/profile");
                setUser(res.data[0]) ;
            } catch (error) {
                setUser(null);
                nav("/");
            }finally{
                setLoading(false);
            }   
        }
        fetchProfile();
    }, []);

    return(
        <AuthContext.Provider value={{user , setUser, loading , setLoading}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth =()=> useContext(AuthContext);