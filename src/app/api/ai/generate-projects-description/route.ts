import { generateAiContent } from "@/lib/gemini";
import { GenerateProjectDescriptionBody } from "@/types/ai.types";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";

const parsePoints = (raw: string): string[] => {
    const clean = raw.replace(/```json|```/g, "").trim()
    const start = clean.indexOf("[")
    const end = clean.lastIndexOf("]")
    const parsed = JSON.parse(start !== -1 && end !== -1 ? clean.slice(start, end + 1) : clean)

    const list = Array.isArray(parsed) ? parsed : parsed.points
    if (
        !Array.isArray(list) ||
        list.length < 2 ||
        list.length > 4 ||
        !list.every((p) => typeof p === "string")
    ) {
        throw new Error("Invalid points format")
    }
    return list
}

export async function POST(req: NextRequest) {
    try {
        const body: GenerateProjectDescriptionBody = await req.json()
        const { experienceLevel, jobTitle, techStack } = body

        if (!experienceLevel || !jobTitle || !Array.isArray(techStack) || techStack.length === 0) {
            return NextResponse.json<ApiResponse>(
                { success: false, message: "Missing fields!" },
                { status: 400 }
            )
        }

        const prompt = `
        You are an expert resume writer and ATS (Applicant Tracking System) specialist.

        TASK:
        Write ONLY the project description bullet points for the "Projects" section of an ATS-friendly resume.

        CANDIDATE DETAILS:
        - Job Title: ${jobTitle}
        - Experience Level: ${experienceLevel}
        - Tech Stack: ${techStack.join(", ")}

        STRICT RULES:
        1. Write 3 bullet points for one realistic, practical project that a ${experienceLevel} ${jobTitle} would build using ONLY the tech stack provided. Do not use any technology that is not in the tech stack. Never write fewer than 2 or more than 4 bullets.
        2. Each bullet must be one sentence of 15 to 25 words.
        3. Start every bullet with a different strong past-tense action verb (for example Developed, Built, Designed, Implemented, Integrated, Optimized, Deployed). Never repeat a starting verb.
        4. Each bullet must follow this pattern: action verb + what was built + technology used + purpose or outcome.
        5. Naturally include every technology from the tech stack at least once across the bullets, using the exact standard spelling (React.js, Node.js, Next.js, MongoDB, Tailwind CSS, REST APIs). Do not stuff keywords or repeat the same one again and again.
        6. Cover different areas across the bullets (for example UI or frontend, backend or API, database, authentication or deployment), depending on what fits the tech stack and job title.
        7. Do NOT invent fake numbers, percentages, user counts, company names, clients, or awards. Describe outcomes in words only (for example "improving page load speed" without a made-up figure).
        8. Write in implied first person: no "I", "my", "me", or "we".
        9. Use simple standard English and standard punctuation only. No emojis, no special symbols, no markdown, no bold, no bullet characters inside the text.
        10. Match depth to the experience level:
        - Fresher/Entry-level: core features, clean UI, CRUD, authentication, responsive design, basic deployment.
        - Mid-level: add performance optimization, state management, testing, API design, CI/CD.
        - Senior-level: add architecture decisions, scalability, security, caching, and system design.

        OUTPUT FORMAT:
        Return ONLY a valid JSON array of strings, one string per bullet point. No introduction, no explanation, no markdown code fences, no extra text.

        Example:
        ["Developed a responsive task management web app using React.js and Tailwind CSS for organising daily work.", "Built secure REST APIs using Node.js and Express.js to handle task creation, updates and deletion.", "Designed MongoDB schemas to store user and task data with fast and reliable queries."]
        `

        const result = await generateAiContent(prompt);
        const raw = result.choices[0].message.content ?? ""

        let points: string[]
        try {
            points = parsePoints(raw)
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
                message: "Project description created!",
                data: { points }
            },
            { status: 201 }
        )

    } catch (error) {
        console.log("Error in generate project description api", error)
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