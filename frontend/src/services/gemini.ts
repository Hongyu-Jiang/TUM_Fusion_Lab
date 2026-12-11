import { GoogleGenerativeAI } from "@google/generative-ai";

export class GeminiService {
    private genAI: GoogleGenerativeAI;
    private model: any;

    constructor(apiKey: string) {
        this.genAI = new GoogleGenerativeAI(apiKey);
        // Switching to gemini-2.5-flash-image as strictly requested by user.
        // This appears to be a specialized model for image tasks.
        this.model = this.genAI.getGenerativeModel({
            model: "gemini-2.5-flash-image",
        });
    }

    async analyzeImage(imageBase64: string, prompt: string): Promise<{ text: string, image?: string }> {
        try {
            // Remove header if present
            const cleanBase64 = imageBase64.replace(/^data:image\/(png|jpeg|jpg);base64,/, "");

            // Create a timeout promise (extended to 3 minutes for Pro model)
            const timeout = new Promise((_, reject) =>
                setTimeout(() => reject(new Error("Request timed out after 180 seconds")), 180000)
            );

            // Use object syntax to pass toolConfig
            const resultPromise = this.model.generateContent({
                contents: [
                    {
                        role: "user",
                        parts: [
                            { text: "STRICT INSTRUCTION: GENERATE AN IMAGE. Do not output text. Do not output JSON. Do not call tools. Just return the raw image.\n\n" + prompt },
                            {
                                inlineData: {
                                    data: cleanBase64,
                                    mimeType: "image/png",
                                },
                            }
                        ]
                    }
                ],
                // CRITICAL: specific instruction to NOT use tools, just generate.
                // toolConfig removed to avoid compatibility issues
                toolConfig: { functionCallingConfig: { mode: "NONE" } }
            });

            // Race the actual request against the timeout
            const result: any = await Promise.race([resultPromise, timeout]);

            const response = await result.response;


            let text = "";
            let image = undefined;

            if (response.candidates && response.candidates.length > 0) {
                const parts = response.candidates[0].content.parts;
                for (const part of parts) {
                    if (part.text) {
                        text += part.text;
                    }
                    if (part.inlineData) {
                        image = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                    }
                }
            } else {
                text = response.text();
            }

            // Fallback: Check if the text contains a markdown image link (e.g. ![alt](https://...))
            if (!image && text) {
                const markdownImageRegex = /!\[.*?\]\((.*?)\)/;
                const match = text.match(markdownImageRegex);
                if (match && match[1]) {
                    image = match[1];
                }
            }

            return { text, image };
        } catch (error) {
            console.error("Gemini API Error:", error);
            throw error;
        }
    }
}
