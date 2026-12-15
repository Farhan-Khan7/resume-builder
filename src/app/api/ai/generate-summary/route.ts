import { generateAiContent } from "@/lib/gemini";
import { connectToDatabase } from "@/lib/mongodb";
import { GenerateSummaryBody } from "@/types/ai.types";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {

        await connectToDatabase();

        const body: GenerateSummaryBody = await req.json()

        const { experienceLevel, skills, jobTitle } = body

        if (!experienceLevel || !skills || !jobTitle) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: "Missing fields!"
            }, {
                status: 400
            });
        }

        const prompt = `
        You are an expert resume writer and ATS (Applicant Tracking System) specialist.
        
        TASK:
        Write ONLY the "Professional Summary" section of an ATS-friendly resume using the details below.

        CANDIDATE DETAILS:
        - Job Title: ${jobTitle}
        - Skills: ${skills}
        - Experience Level: ${experienceLevel}

        STRICT RULES:
        1. Length: between 80 and 100 words. Never go below 50 or above 80.
        2. Format: a single plain-text paragraph. No bullet points, no headings, no markdown, no bold, no emojis, no quotation marks.
        3. Start directly with the job title or a strong descriptor (e.g., "Results-driven ${jobTitle} with...").
        5. Match the tone to the experience level:
        4. Naturally include the job title and the most relevant skills from the list exactly as written, so ATS keyword matching works. Do not stuff keywords or repeat the same word unnecessarily.
        - Fresher/Entry-level: focus on strong fundamentals, projects, learning ability and eagerness to contribute.
        - Mid-level: focus on hands-on experience, delivery, collaboration and problem-solving.
        - Senior-level: focus on technical leadership, architecture, mentoring and business impact.
        6. Write in implied first person: no "I", "my", "me", or "we".
        7. Use strong action-oriented, professional language. Avoid clichés like "hard-working", "team player", "passionate", "go-getter".
        8. Do NOT invent company names, years of experience, certifications, metrics or achievements that are not given in the details above.
        9. Use simple, standard English words and standard punctuation only, since ATS parsers struggle with special characters.

        OUTPUT:
        Return only the final summary paragraph. No introduction, no explanation, no word count, no extra text.
        `

        const result = await generateAiContent(prompt);

        const summary = result.choices[0].message.content

        return NextResponse.json<ApiResponse>({
            success: true,
            message: "Summary created!",
            data: {
                summary
            }
        }, {
            status: 201
        })

    } catch (error) {
        console.log("Error in generate summary api", error)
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