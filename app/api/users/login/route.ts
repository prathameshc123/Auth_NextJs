import {connect} from "../../../../dbConfig/dbConfig";

import User from "@/models/userModel";

import { NextRequest,NextResponse } from "next/server";

import bcrypt from "bcrypt";


import jwt from "jsonwebtoken"



connect();


export async function POST(request:NextRequest){
    try {
       const reqBody= await request.json();
       const {email,password}=reqBody;
       console.log(reqBody);

       const user=await User.findOne({email})
       if(!user){
        return NextResponse.json({error:"User does not exist"},{status:400})
       }
       //check password is correct
       const validPassword=await bcrypt.compare(password,user.password);
       if(!validPassword){
        return NextResponse.json({error:"invalid password"},{status:400});
       }

       //create token data
       const tokenData={
        id:user._id,
        username:user.userName,
        email:user.email
       }
       //create token
       const token=await jwt.sign(tokenData,process.env.TOKEN_SECRET!,{expiresIn:"12h"});

       const response=NextResponse.json({
        message:"login successful",
        success:true
       });

       response.cookies.set("token",token,{
        httpOnly:true,
       })

       return response;
    } catch (error) {
        console.log("Error in login route:", error);
        return NextResponse.json({message:"Internal Server Error"}, {status:500});
    }
}