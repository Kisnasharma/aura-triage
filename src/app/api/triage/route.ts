import { NextRequest, NextResponse } from "next/server";
import { model, triagePrompt } from "@/lib/gemini";

export async function POST(req: NextRequest) {
    try {
        const { input } = await req.json();

        if (!input) {
            return NextResponse.json({ error: "Input is required" }, { status: 400 });
        }

        const prompt = triagePrompt.replace("[[INPUT]]", input);
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean the text from possible markdown code blocks
        const cleanedJson = text.replace(/```json|```/g, "").trim();
        const structuredData = JSON.parse(cleanedJson);

        return NextResponse.json(structuredData);
    } catch (error: any) {
        console.error("Triage API Error:", error);
        return NextResponse.json(
            { error: "Failed to process triage data", details: error.message },
            { status: 500 }
        );
    }
}
