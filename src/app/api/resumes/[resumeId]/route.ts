import { getCurrentUser } from "@/lib/getCurrentUser";
import { connectToDatabase } from "@/lib/mongodb";
import { ResumeModel } from "@/models/Resume.model";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";

async function GET(req: NextRequest, { params }: { params: Promise<{ resumeId: string }> }) {

    try {

        await connectToDatabase();

        const user = await getCurrentUser();
        const { resumeId } = await params;

        const resume = await ResumeModel.findOne({
            _id: resumeId,
            user_id: user
        })

        if (!resume) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: "Resume not found!",
            }, {
                status: 404
            })
        }

        return NextResponse.json<ApiResponse>({
            success: true,
            message: "Resume fetched successfully!",
            data: resume
        }, {
            status: 200
        })

    } catch (error) {
        return NextResponse.json<ApiResponse>({
            success: false,
            message: "something went wrong!"
        }, {
            status: 500
        })
    }
}

async function PATCH(req: NextRequest, { params }: { params: Promise<{ resumeId: string }> }) {

    try {

        await connectToDatabase();

        const user = await getCurrentUser();

        const body = await req.json();



        const { resumeId } = await params;

        const updatedResume = await ResumeModel.findOneAndUpdate({
            _id: resumeId,
            user_id: user
        }, {
            $set: body,
            new: true,
            runValidators: true
        })

        if (!updatedResume) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: "Updated Resuem failed to updated!",
            }, {
                status: 400
            })
        }

        return NextResponse.json<ApiResponse>({
            success: true,
            message: "Resume Updated fetched successfully!",
            data: updatedResume
        }, {
            status: 200
        })

    } catch (error) {
        return NextResponse.json<ApiResponse>({
            success: false,
            message: "something went wrong!"
        }, {
            status: 500
        })
    }
}