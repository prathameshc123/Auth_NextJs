import {connect} from "../../../../dbConfig/dbConfig";

import User from "@/models/userModel";

import { NextRequest,NextResponse } from "next/server";

import bcrypt from "bcrypt";
import { sendEmail } from "@/helpers/mailer";




connect();

export async function POST(request:NextRequest){
    try {
        const reqBody=await request.json();
        const {userName,email,password}=reqBody;

        console.log("Signup request body:", reqBody);
       const user=await User.findOne({email});

       if(user){
        return NextResponse.json({message:"User already exists"}, {status:400});
       }

       const salt=await bcrypt.genSalt(10);
       const hashedPassword=await bcrypt.hash(password,salt);

       const newUser=new User({userName,email,password:hashedPassword});

       const savedUser=await newUser.save();
       console.log("saved user",savedUser);

       await sendEmail({email,emailType:"VERIFY_EMAIL",userID:savedUser._id})

       return NextResponse.json({
        message:"user created successfully",
        success:true,
        savedUser
       })

    } catch (error) {
        console.log("Error in signup route:", error);
        return NextResponse.json({message:"Internal Server Error"}, {status:500});
    }        
}