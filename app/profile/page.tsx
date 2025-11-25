"use client"
import axios from "axios"
import Link from "next/link"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"
import React,{useState} from "react"
export default  function ProfilePage(){
    const router=useRouter();
    const [data,setData]=useState("nothing");
    const logout=async ()=>{
        try {
          await axios.get("/api/users/logout") 
          toast.success('logout successful')
            router.push("/login");
        } catch (error) {
            console.log("logout failed")
        }
    }

    const getUserDetails=async ()=>{
        const res=await axios.get('/api/users/me')
        
        console.log(res.data);
        setData(res.data.data._id);
    }
    return(
        <div className="flex flex-col items-center
        justify-center min-h-screen py-2">
            <h1>
                Profile Page
            </h1>
            <hr />
            <h2 className="p-1 rounded bg-green-500 mb-4">{data==='nothing'?"Nothing":
                <Link href={`/profile/${data}`}> {data}</Link>}</h2>
            <hr />

            <button 
            onClick={logout}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg
            hover:bg-blue-600 transition-colors">
                Logout
            </button >

            <button
            onClick={getUserDetails}
            className=" mt-4 bg-green-800 text-white px-4 py-2 rounded-lg
            hover:bg-blue-600 transition-colors">
                GetUser Details
            </button>
        </div>
    )
}   