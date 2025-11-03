
import { GoogleGenAI } from "@google/genai";
import { fileToBase64 } from '../utils/fileUtils';

// A new GoogleGenAI instance is created for each call to ensure the latest API key is used.
// This is a best practice when the API key might be managed dynamically.
const getAIClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const transcribeAudio = async (audioFile: File): Promise<string> => {
  try {
    const ai = getAIClient();
    const audioBase64 = await fileToBase64(audioFile);

    const audioPart = {
      inlineData: {
        mimeType: audioFile.type,
        data: audioBase64,
      },
    };

    const textPart = {
      text: `Tu es un expert en transcription audio. Transcris l'audio suivant. Il y a deux interlocuteurs. Identifie-les et nomme-les "Interlocuteur 1" et "Interlocuteur 2". Ta réponse doit être uniquement la transcription formatée comme un script, sans aucun commentaire, introduction, ou texte supplémentaire.`,
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: [{ parts: [audioPart, textPart] }],
    });

    return response.text;
  } catch (error) {
    console.error("Error during transcription:", error);
    if (error instanceof Error) {
        return `An error occurred during transcription: ${error.message}`;
    }
    return "An unknown error occurred during transcription.";
  }
};
