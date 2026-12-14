import { connectToDatabase } from "@/lib/mongodb"
import { generateToken } from "@/lib/token";
import { userModel } from "@/models/User.model";
import { ApiResponse } from "@/types/api.types";
import { RegisterUser } from "@/types/user.type";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        await connectToDatabase();

        let body: RegisterUser = await req.json()

        let { name, email, password } = body

        if (!name || !email || !password) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: "All fields are required!",
                data: {
                    name,
                    email,
                }
            }, {
                status: 400
            })
        }

        let isExisted = await userModel.findOne({ email })

        if (isExisted) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: "User already exists!",
                data: {
                    name,
                    email,
                }
            }, {
                status: 409
            })
        }

        let newUser = await userModel.create({ name, email, password })

        let token = generateToken({ _id: newUser._id.toString() })

        const response = NextResponse.json<ApiResponse>({
            success: true,
            message: "User created successfully!",
            data: {
                _id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        }, {
            status: 201
        })


        response.cookies.set('token', token, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 60 * 60 * 1000
        })

        return response
    } catch (error) {
        return NextResponse.json<ApiResponse>({
            success: false,
            message: "Something went wrong ",
            error: {
                error
            }
        }, {
            status: 500
        })
    }
}