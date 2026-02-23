import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
});

export const triagePrompt = `
You are a highly capable Clinical Triage Assistant. Your task is to analyze unstructured clinical information (patient descriptions, notes, etc.) and extract structured data to support healthcare professionals.

Inputs can be text or transcripts of audio conversations.

Analyze the following input:
[[INPUT]]

Provide the output in STRICT JSON format with the following keys:
1. "summary": A concise (2-3 sentences) clinical summary of the patient's condition.
2. "symptoms": A list of extracted symptoms.
3. "timeline": A chronological list of key events or symptom progression.
4. "riskIndicators": A list of specific clinical risks or red flags identified.
5. "keyEvents": Any significant medical history or incidents mentioned.
6. "urgency": A classification: "High", "Medium", or "Low".
7. "reasoning": A brief explanation for the urgency level.

Focus on medical accuracy and clarity. Do not include placeholders or generic advice. If information is missing, use empty arrays or null.
`;
