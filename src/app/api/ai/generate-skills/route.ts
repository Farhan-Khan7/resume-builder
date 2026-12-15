import { generateAiContent } from "@/lib/gemini";
import { connectToDatabase } from "@/lib/mongodb";
import { GenerateSkillBody, GenerateSummaryBody } from "@/types/ai.types";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";

const parseSkills = (raw: string): string[] => {
    const clean = raw.replace(/```json|```/g, "").trim()
    const start = clean.indexOf("[")
    const end = clean.lastIndexOf("]")
    const parsed = JSON.parse(start !== -1 && end !== -1 ? clean.slice(start, end + 1) : clean)

    const list = Array.isArray(parsed) ? parsed : parsed.skills
    if (!Array.isArray(list) || list.length === 0 || !list.every((s) => typeof s === "string")) {
        throw new Error("Invalid skills format")
    }
    return list
}

export async function POST(req: NextRequest) {
    try {
        await connectToDatabase();

        const body: GenerateSkillBody = await req.json()
        const { experienceLevel, jobTitle } = body

        if (!experienceLevel || !jobTitle) {
            return NextResponse.json<ApiResponse>(
                { success: false, message: "Missing fields!" },
                { status: 400 }
            );
        }

        const prompt = `
        You are an expert resume writer and ATS (Applicant Tracking System) specialist.

        TASK:
        Generate ONLY the "Technical Skills" section of an ATS-friendly resume for the candidate below.

        CANDIDATE DETAILS:
        - Job Title: ${jobTitle}
        - Experience Level: ${experienceLevel}

        STRICT RULES:
        1. Choose the most relevant, industry-standard technical skills that a ${experienceLevel} ${jobTitle} is expected to have. Never include skills unrelated to the job title.
        2. Include a total of 15 to 25 skills.
        3. Group skills into 4 to 6 categories relevant to the job title. Use standard category names that ATS parsers recognise, for example: Languages, Frontend, Backend, Databases, Tools & Platforms, Testing, DevOps. Use only the categories that apply.
        4. Use the official, standard spelling of every skill so ATS keyword matching works. Examples: JavaScript (not Java Script), TypeScript, React.js, Node.js, Next.js, Express.js, MongoDB, PostgreSQL, Tailwind CSS, REST APIs, Git, GitHub.
        5. Write each skill once. No duplicates, and no full form together with its abbreviation. Write just "CI/CD", not both.
        6. Technical skills only. No soft skills (communication, teamwork, leadership), no personality words, no sentences.
        7. No skill ratings, percentages, star levels, progress bars, or words like "Basic", "Intermediate", "Expert".
        8. Order the skills inside each category from most important to least important for the job title.
        9. Plain text only. No emojis, no special symbols, no markdown, no bullet characters.
        10. Match depth to the experience level:
        - Fresher/Entry-level: core fundamentals, modern frameworks, version control, basic tools.
        - Mid-level: add testing, CI/CD, cloud basics, performance and API design.
        - Senior-level: add system design, architecture, cloud platforms, scalability, security.

        OUTPUT FORMAT:
        Return ONLY a valid JSON array of strings. Each string must be one category name, then a colon, then its skills separated by commas. No introduction, no explanation, no markdown code fences, no extra text.

        Example:
        ["Languages: JavaScript, TypeScript, HTML, CSS", "Frontend: React.js, Next.js, Tailwind CSS", "Backend: Node.js, Express.js, REST APIs", "Databases: MongoDB, PostgreSQL", "Tools & Platforms: Git, GitHub, Postman"]
        `

        const result = await generateAiContent(prompt);
        const raw = result.choices[0].message.content ?? ""

        let skillsList: string[]
        try {
            skillsList = parseSkills(raw)
        } catch (err) {
            console.log("RAW AI OUTPUT:", raw)
            console.log("PARSE ERROR:", err)
            return NextResponse.json<ApiResponse>(
                { success: false, message: "AI returned invalid format, try again" },
                { status: 502 }
            )
        }

        return NextResponse.json<ApiResponse>(
            {
                success: true,
                message: "Skills generated!",
                data: { skills: skillsList }
            },
            { status: 201 }
        )

    } catch (error) {
        console.log("Error in generate skills api", error)
        return NextResponse.json<ApiResponse>(
            {
                success: false,
                message: "Something went wrong",
                error: { error }
            },
            { status: 500 }
        )
    }
}