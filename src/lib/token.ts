import { TokenPayload } from "@/types/user.type";
import jwt from "jsonwebtoken";

export const generateToken = (payload : TokenPayload):string => {
    return jwt.sign(payload , process.env.JWT_SECRET! , {
        expiresIn : '1h'
    })
}


export const verifyToken = (token : string) => {
    try {
        const decoded = jwt.verify(token , process.env.JWT_SECRET!) as TokenPayload;
        return decoded;
    } catch (error) {
        throw new Error("Invalid token");
    }
}