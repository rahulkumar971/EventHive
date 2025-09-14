// The CORRECTED and REAL geminiService.ts

import { GoogleGenerativeAI } from "@google/generative-ai";

// Get the API Key using Vite's required naming convention
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

// Check if the API key exists
if (!apiKey) {
    throw new Error("VITE_GEMINI_API_KEY is not set in the environment variables. Please check your .env.local file.");
}

// Initialize the Google AI client with your key
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// This is a helper function to call the AI and handle errors
const callGemini = async (prompt: string): Promise<string> => {
    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "Sorry, there was an error contacting the AI. Please check the console for details.";
    }
};

// --- Real AI Functions ---

export const generateEmail = async (recipient: string, topic: string): Promise<string> => {
    console.log(`Generating a real email for ${recipient} about ${topic}...`);
    const prompt = `Write a professional and concise outreach email to a person named ${recipient} about the topic of ${topic}. The email should be friendly but formal, and end with a clear call to action, like asking for a brief call. Sign it as "[Your Name]". Do not include a subject line.`;
    
    return await callGemini(prompt);
};

export const suggestVenues = async (eventType: string, city: string): Promise<string[]> => {
    console.log(`Suggesting real venues for ${eventType} in ${city}...`);
    const prompt = `List four diverse and interesting venue suggestions for a "${eventType}" in ${city}. For each venue, provide a very short, one-sentence description of why it's a good fit. Format the response as a simple list.`;

    const responseText = await callGemini(prompt);
    // Split the response into an array of lines
    return responseText.split('\n').filter(line => line.trim() !== '');
};

export const summarizeNotes = async (notes: string): Promise<string> => {
    console.log("Summarizing real notes...");
    if (!notes.trim()) {
        return "Please provide some notes to summarize.";
    }
    const prompt = `Please summarize the following meeting notes into a few key bullet points. Identify the main topics, decisions, and any action items mentioned. Here are the notes:\n\n---\n${notes}\n---`;

    return await callGemini(prompt);
};

// This function is just for show in the original code, but we'll leave it
export const predictLeadScore = async (leadInfo: string): Promise<number> => {
    console.log("Predicting lead score (simulation)...");
    const mockScore = Math.floor(Math.random() * 40) + 60; // Random score between 60 and 100
    return new Promise(resolve => setTimeout(() => resolve(mockScore), 500));
};