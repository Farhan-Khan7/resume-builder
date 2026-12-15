import { generateAiContent } from "@/lib/gemini";
import { GenerateExperienceDescriptionBody } from "@/types/ai.types";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";

const cleanParagraph = (raw: string): string => {
    const text = raw
        .replace(/```[a-z]*|```/g, "")
        .replace(/[*_#>`]/g, "")
        .replace(/^\s*[-•]\s*/gm, "")
        .replace(/^["']|["']$/g, "")
        .replace(/\s*\n+\s*/g, " ")
        .replace(/\s{2,}/g, " ")
        .trim()

    const wordCount = text.split(/\s+/).filter(Boolean).length
    if (wordCount < 40 || wordCount > 120) {
        throw new Error(`Invalid paragraph length: ${wordCount} words`)
    }
    return text
}

export async function POST(req: NextRequest) {
    try {
        const body: GenerateExperienceDescriptionBody = await req.json()
        const { experienceLevel, jobRole, techStack, yearsOfExperience } = body

        if (
            !experienceLevel ||
            !jobRole ||
            !Array.isArray(techStack) ||
            techStack.length === 0 ||
            typeof yearsOfExperience !== "number" ||
            yearsOfExperience < 0
        ) {
            return NextResponse.json<ApiResponse>(
                { success: false, message: "Missing or invalid fields!" },
                { status: 400 }
            )
        }

        const prompt = `
        You are an expert resume writer and ATS (Applicant Tracking System) specialist.

        TASK:
        Write ONLY the job description paragraph for one "Work Experience" entry of an ATS-friendly resume.

        CANDIDATE DETAILS:
        - Job Role: ${jobRole}
        - Experience Level: ${experienceLevel}
        - Years of Experience in this role: ${yearsOfExperience}
        - Tech Stack: ${techStack.join(", ")}

        STRICT RULES:
        1. Length: between 60 and 90 words. Never go below 60 or above 90.
        2. Format: a single plain-text paragraph of 3 to 4 sentences. No bullet points, no headings, no markdown, no bold, no emojis, no quotation marks, no line breaks.
        3. Describe realistic responsibilities and contributions of a ${experienceLevel} ${jobRole} with ${yearsOfExperience} years of experience.
        4. Start every sentence with a different strong past-tense action verb (for example Developed, Built, Designed, Implemented, Integrated, Optimized, Collaborated, Deployed, Maintained). Never repeat a starting verb.
        5. Use ONLY technologies from the tech stack provided. Include every technology at least once, using the exact standard spelling (React.js, Node.js, Next.js, MongoDB, Tailwind CSS, REST APIs). Do not stuff keywords or repeat the same one again and again.
        6. Cover different areas across the sentences (for example feature development, API or backend work, database handling, code quality or testing, teamwork with designers and other developers), depending on what fits the job role.
        7. Do NOT invent fake numbers, percentages, user counts, revenue, company names, clients, certifications, or awards. Describe outcomes in words only (for example "improving page load speed" without a made-up figure).
        8. Write in implied first person: no "I", "my", "me", or "we".
        9. Use simple standard English and standard punctuation only (commas and full stops). No emojis, no special symbols, since ATS parsers struggle with them.
        10. Match depth to the years of experience and level:
        - 0 to 1 years or Fresher/Intern: building features, fixing bugs, learning codebase, responsive UI, basic APIs, working under guidance.
        - 2 to 4 years or Mid-level: owning modules end to end, API design, performance optimization, testing, code reviews, working with cross-functional teams.
        - 5+ years or Senior-level: technical leadership, architecture decisions, scalability, security, mentoring junior developers, improving engineering processes.

        OUTPUT:
        Return only the final paragraph. No introduction, no explanation, no word count, no extra text.
        `

        const result = await generateAiContent(prompt);
        const raw = result.choices[0].message.content ?? ""

        let description: string
        try {
            description = cleanParagraph(raw)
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
                message: "Work experience description created!",
                data: { description }
            },
            { status: 201 }
        )

    } catch (error) {
        console.log("Error in generate experience description api", error)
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