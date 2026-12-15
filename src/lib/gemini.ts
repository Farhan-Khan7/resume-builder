




// ======================== GROQ API SETUP ===============================


import Groq from "groq-sdk";

const groq = new Groq({ 
    apiKey: process.env.GROQ_API_KEY 
});


export async function generateAiContent(prompt:string) {
    return groq.chat.completions.create({
        messages: [
            {
                role: "user",
                content: prompt
            },
        ],
        model: "openai/gpt-oss-20b",
    });
}
