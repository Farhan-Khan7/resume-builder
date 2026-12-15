import { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "./token";

export async function getCurrentUser(){
    
    const cookieStore = await cookies();

    const token = cookieStore.get('token')?.value

    if(!token) throw new Error("token not found!");

    const decode = verifyToken(token)

    if(!decode) throw new Error("unauthorized!")

    return decode._id


}