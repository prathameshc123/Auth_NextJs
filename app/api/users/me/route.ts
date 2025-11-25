import { getDataFromToken } from "@/helpers/getDataFromToken";  
import { NextRequest,NextResponse } from "next/server";
import User from "@/models/userModel";
import {connect} from "@/dbConfig/dbConfig"
import { getErrorMessage } from "@/helpers/getErrorMessage";

connect();

export async function GET(request:NextRequest){
    try{
const userID= await getDataFromToken(request);
const user=await User.findOne({_id:userID}).select("-password -isAdmin");
return NextResponse.json({
    Message:"User data fetched successfully",
    data:user,  
}); 
    }catch(error){
        console.log(getErrorMessage(error))
    }
}