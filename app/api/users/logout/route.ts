import { NextResponse } from "next/server";


export async function GET() {
    try {
        const response=await NextResponse.json({
            message:"logout successful",
            success:true
        })

        response.cookies.set("token","",
            {httpOnly:true,expires:new Date(0)}
        )

        return response;
    } catch (error) {
        console.log("Error in logout route:", error);
        return NextResponse.json({message:"Internal Server Error"}, {status:500});
    }
}