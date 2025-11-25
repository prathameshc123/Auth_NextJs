"use client";
import Link from "next/link";
import React from "react";
import {useRouter} from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

 

export default function LoginPage(){

    const router=useRouter()
    const [user,setUser]=React.useState(()=>({
    
        email:"",
        password:""
    })); 

    const [loading,setLoading]=React.useState(false);
    const buttonDisabled = !(user.email.length>0 &&  user.password.length>0);

   
    const onLogin=async()=>{
        try {
            setLoading(true);
          const response=  await axios.post("/api/users/login",user);
          console.log("login success",response.data);
          toast.success("login success");
           router.push("/profile");
        } catch (error) {
            console.log("login failed");
            toast.error(error instanceof Error ? error.message : "login failed"); 
           
        }finally{
            setLoading(false);
        }
    }
    return(
        <div className="flex flex-col items-center
        justify-center min-h-screen py-2">
            <h1>
                {  loading?"Processing":"Login"}
            </h1>
            <hr />
           
            <label htmlFor="email">email</label>
            <input
            className="p-2 border border-gray-300 rounded-lg mb-4
            focus:outline-none focus:border-gray-600"
             type="text"
            id="email"
            value={user.email}
            onChange={(e)=>setUser({...user,email:e.target.value})}
            placeholder="email" />

            <label htmlFor="password">password</label>
            <input
            className="p-2 border border-gray-300 rounded-lg mb-4
            focus:outline-none focus:border-gray-600"
             type="password"
            id="password"
            value={user.password}
            onChange={(e)=>setUser({...user,password:e.target.value})}
            placeholder="password" />

            <button
            className="bg-blue-500 text-white px-4 py-2 rounded-lg
            hover:bg-blue-600 transition-colors"
            onClick={onLogin}
            >Login here</button>
            <br />    
             <Link href="/signup"> Visit Signup page</Link>
        </div>
    )
}