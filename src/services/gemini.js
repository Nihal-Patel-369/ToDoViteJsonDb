import { GoogleGenAI } from "@google/genai"

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
})

export const getTaskSuggestion = async (task) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        User task: "${task}"

        Give a short productivity suggestion in 1 sentence.
        Friendly and motivational tone.
      `
    })

    return response.text
  } catch (error) {
    console.log(error)
    return "No AI suggestion available."
  }
}