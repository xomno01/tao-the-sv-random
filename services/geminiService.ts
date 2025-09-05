
import { GoogleGenAI, Type, Modality, GenerateContentResponse } from "@google/genai";
import { University } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Using a placeholder. Please set your API key for the app to function.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "YOUR_API_KEY_HERE" });

export const generateAIProfile = async (university: University, countryName: string): Promise<any | null> => {
    const prompt = `Create a realistic student profile for a student at ${university.name} in ${countryName}.
    - Provide a full name appropriate for ${countryName}'s naming conventions.
    - Provide a plausible date of birth in YYYY-MM-DD format for a typical undergraduate student (born between 2003-2006).
    - Provide a relevant major/course offered at a university like this.
    - Provide a believable class schedule (e.g., 'Mon, Wed (10-12am)').
    - Provide a plausible classroom number (e.g., 'D5-301' or 'Hall-2A').
    Respond with ONLY a valid JSON object.`;
    
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING, description: "Student's full name" },
                        dob: { type: Type.STRING, description: "Date of birth in YYYY-MM-DD format" },
                        course: { type: Type.STRING, description: "Academic major or course" },
                        schedule: { type: Type.STRING, description: "Class schedule" },
                        room: { type: Type.STRING, description: "Classroom number" }
                    },
                }
            }
        });
        const profileText = response.text.trim();
        return JSON.parse(profileText);
    } catch (error) {
        console.error("Error generating AI profile:", error);
        return null;
    }
};

export const generateStudentImage = async (ethnicity: string): Promise<string | null> => {
    const gender = Math.random() > 0.5 ? 'male' : 'female';
    const prompt = `A realistic, professional, centered headshot of a young ${ethnicity} ${gender} university student, looking directly at the camera. Neutral, plain background.`;
    
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png'
            }
        });

        const base64Data = response.generatedImages[0]?.image?.imageBytes;
        if (!base64Data) throw new Error("No image data in API response.");
        return `data:image/png;base64,${base64Data}`;
    } catch (error) {
        console.error("Error generating student image:", error);
        return null;
    }
};

export const generateAILogo = async (universityName: string, countryName: string): Promise<string | null> => {
    const prompt = `Official logo for ${universityName}, ${countryName}. Centered, high-resolution, vector style, on a transparent background.`;
    
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png',
            }
        });

        const base64Data = response.generatedImages[0]?.image?.imageBytes;
        if (!base64Data) throw new Error("No image data in API response for logo.");
        return `data:image/png;base64,${base64Data}`;
    } catch (error) {
        console.error("Error generating AI logo:", error);
        return null;
    }
};

export const removeLogoBackground = async (base64WithPrefix: string): Promise<string | null> => {
    const mimeType = base64WithPrefix.substring(base64WithPrefix.indexOf(":") + 1, base64WithPrefix.indexOf(";"));
    const base64Data = base64WithPrefix.split(',')[1];
    
    const prompt = "Remove the background of this image, making it transparent. Keep only the main logo/subject in high quality.";

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
                parts: [
                    { text: prompt },
                    { inlineData: { mimeType, data: base64Data } }
                ]
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        
        const newBase64Data = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;
        if (!newBase64Data) throw new Error("Could not remove logo background.");
        
        return `data:image/png;base64,${newBase64Data}`;
    } catch (error) {
        console.error("Error removing logo background:", error);
        return null;
    }
};
