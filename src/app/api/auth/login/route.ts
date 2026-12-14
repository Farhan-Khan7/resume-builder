import { connectToDatabase } from "@/lib/mongodb";
import { generateToken } from "@/lib/token";
import { userModel } from "@/models/User.model";
import { ApiResponse } from "@/types/api.types";
import { LoginUser } from "@/types/user.type";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        await connectToDatabase();

        let body: LoginUser = await req.json()

        let { email, password } = body

        if (!email || !password) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: "All fields are required!",
                data: {
                    email,
                }
            }, {
                status: 400
            })
        }

        let isExisted = await userModel.findOne({ email })

        if (!isExisted) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: "User not found!",
                data: {
                    email,
                }
            }, {
                status: 404
            })
        }


        let matches = isExisted.comparePassword(password)

        if (!matches) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: "Invalid Credentials",
            }, {
                status: 404
            })
        }


        let token = generateToken({ _id: isExisted._id.toString() })

        const response = NextResponse.json<ApiResponse>({
            success: true,
            message: "User Logged in successfully!",
            data: {
                _id: isExisted._id,
                name: isExisted.name,
                email: isExisted.email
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