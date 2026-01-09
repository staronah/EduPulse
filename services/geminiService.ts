
import { GoogleGenAI } from "@google/genai";
import { StudentResult } from "../types";

/**
 * Generates an AI-powered analysis of the student's terminal performance using Gemini.
 */
export const getAIAnalysis = async (result: StudentResult): Promise<string | undefined> => {
  try {
    // Initialize the Gemini API client with the environment API key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Generate content using gemini-3-flash-preview for basic text analysis tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an expert Nigerian school counselor. Analyze this terminal result:
      Term: ${result.term}
      Academic Year: ${result.academicYear}
      Average: ${result.gpa}%
      Position: ${result.rank}
      Decision: ${result.decision}
      Grades: ${JSON.stringify(result.grades.map(g => ({ name: g.name, score: g.score, grade: g.grade, remarks: g.remarks })))}
      
      Provide a concise (max 150 words) encouraging feedback in a professional tone, focusing on strengths and one or two areas for improvement. Mention the student's position in class.`,
    });
    
    // Extract text directly from the response object as per guidelines
    return response.text;
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return "Could not generate analysis at this time. Please try again later.";
  }
};
