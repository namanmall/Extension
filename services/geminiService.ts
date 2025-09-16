import { GoogleGenAI } from "@google/genai";
import type { ChatMessage } from '../types';

// FIX: Initialize with apiKey object and use process.env.API_KEY directly,
// as per coding guidelines. The fallback key and warning are removed.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getChatResponse(
  history: ChatMessage[]
): Promise<string> {
    try {
        // Using the chat API is the correct way for multi-turn conversations.
        // The full history including the last user message is in the `history` array.
        const chatHistory = history.slice(0, -1).map(msg => ({
            role: msg.role,
            parts: [{ text: msg.text }]
        }));
        
        const lastMessage = history[history.length - 1];

        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            history: chatHistory
        });

        const response = await chat.sendMessage({ message: lastMessage.text });
        return response.text;
    } catch (error) {
        console.error("Error getting chat response:", error);
        return "Sorry, an error occurred. Please check the console for details.";
    }
}

// ADD: `summarize` function to fix missing export error.
export async function summarize(content: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Please provide a concise summary of the following text:\n\n---\n\n${content}`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating summary:", error);
    return "Sorry, an error occurred while generating the summary. Please check the console for details.";
  }
}

// ADD: `generateTranscript` function to fix missing export error.
export async function generateTranscript(content: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a transcript from the following content. If it appears to be from a video, structure it as a speaker-by-speaker transcript. If it's an article, create a summarized transcript of the key points:\n\n${content}`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating transcript:", error);
    return "Sorry, an error occurred while generating the transcript. Please check the console for details.";
  }
}

// ADD: `assistWriting` function to fix missing export error.
export async function assistWriting(text: string, instruction: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Original text:\n"${text}"\n\nInstruction: ${instruction}\n\nRewrite the text based on the instruction.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error assisting with writing:", error);
    return "Sorry, an error occurred while processing your request. Please check the console for details.";
  }
}
