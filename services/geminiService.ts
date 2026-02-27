
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateArticle(topic: string): Promise<string> {
    try {
        const fullPrompt = `
            Generate a thoughtful, insightful, and reflective article about life, focusing on the theme of: "${topic}".

            The article should be well-structured with a clear introduction, body, and conclusion.
            Use a compassionate and inspiring tone.
            The length should be around 500-700 words.
            Incorporate storytelling or relatable examples to connect with the reader.
            Format the output using Markdown with headers, bold text for emphasis, and paragraphs.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: fullPrompt,
            config: {
                temperature: 0.7,
                topP: 0.95,
            }
        });

        const text = response.text;
        if (!text) {
            throw new Error("Received an empty response from the API.");
        }

        return text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Could not connect to the generative service.");
    }
}
