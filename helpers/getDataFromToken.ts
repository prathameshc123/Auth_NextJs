import { NextRequest } from "next/server";

import jwt, { JwtPayload } from "jsonwebtoken";
interface TokenPayload extends JwtPayload {
  id: string;
}


export const getDataFromToken=(request:NextRequest)=>{
    try {
        const token=request.cookies.get("token")?.value;
        if(!token){
            throw new Error("No token found");
        }
        const decodedToken=jwt.verify(token,process.env.TOKEN_SECRET!)as TokenPayload;

        return decodedToken.id;
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error(String(error));
    }
}