"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import {useRouter} from "next/navigation";
import axios, { AxiosError } from "axios";
import {toast} from "react-hot-toast";
 

export default function SignupPage(){
    const router=useRouter();
    const [user,setUser]=React.useState(()=>({
        userName:"",
        email:"",
        password:""
    })); 
    const [loading,setLoading]=React.useState(false);
    const buttonDisabled = !(user.email.length>0 && user.userName.length>0 && user.password.length>0);
    const onSignup=async()=>{
        try {
            setLoading(true);
          const response=await axios.post("/api/users/signup",user);
          console.log("Signup success",response.data);
          router.push("/login")
        } catch (error) {
            console.log("Signup error:", error);
           toast.error(error instanceof Error ? error.message : "Signup failed"); 
        }finally{
            setLoading(false);
        }
    }
    return(
        <div className="flex flex-col items-center
        justify-center min-h-screen py-2">
            <h1>
                {loading?"Processing":"Signup"}
            </h1>
            <hr />
            <label htmlFor="username">username</label>
            <input
            className="p-2 border border-gray-300 rounded-lg mb-4
            focus:outline-none focus:border-gray-600"
             type="text"
            id="username"
            value={user.userName}
            onChange={(e)=>setUser({...user,userName:e.target.value})}
            placeholder="username" />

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
            onClick={onSignup}
            > {buttonDisabled?"No Signup":"Signup "}</button>
            <br />
             <Link href="/login"> Visit login page</Link>
        </div>
    )
}