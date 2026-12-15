import { getCurrentUser } from "@/lib/getCurrentUser";
import { connectToDatabase } from "@/lib/mongodb";
import { ResumeModel } from "@/models/Resume.model";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {

    try {
        await connectToDatabase();

        const userId = await getCurrentUser();

        const newResume = await ResumeModel.create({
            user_id: userId,
            title: "",
            summary: "",
            personalInfo: {},
            experiences: [],
            projects: [],
            skills: [],
            education: [],
            certifications: []
        })

        return NextResponse.json<ApiResponse>({
            success: true,
            message: " Resume created successfully!",
            data: newResume
        }, {
            status: 201

        })

    } catch (error) {
        return NextResponse.json<ApiResponse>({
            success: false,
            message: "something went wrong!",

        }, {
            status: 500
        })
    }
}