import { IResume } from "@/types/resume.types";
import mongoose from "mongoose";

export const ResumeSchema = new mongoose.Schema<IResume>({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    title: {
        type: String,
        default: ''
    },
    summary: {
        type: String,
        default: ''
    },
    personalInfo: {
        type: {
            fullname: String,
            email: String,
            mobile: String,
            location: String,
            linkedin: String,
            github: String,
            portfolio: String,
        },
        default: {}

    },
    education: {
        type: [
            {
                institution: String,
                degree: String,
                startDate: String,
                endDate: String,
            }
        ],
        default: []
    },
    experiences: {
        type: [
            {
                company: String,
                position: String,
                startDate: String,
                endDate: String,
                description: String,

            }
        ],
        default: []
    },
    projects: {
        type: [
            {
                title: String,
                description: String,
                livelink: String,
                githublink: String,
                techStack: [String],
            }
        ],
        default: []
    },
    skills: {
        type: [String],
        default: []
    },
    certifications: {
        type: [String],
        default: []
    }

}, {
    timestamps: true
})



export const ResumeModel = mongoose.model("Resume", ResumeSchema)