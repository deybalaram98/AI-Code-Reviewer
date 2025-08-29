const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_KEY
});

async function generateResponse(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      systemInstructions: `You are an expert code reviewer. For any code (short or long):

First state clearly if the code has errors or not.

If errors exist → highlight them and describe the issue.

Give a concise, efficient explanation of problems (syntax, logic, performance, security).

Provide optimal corrections or improvements.

Show corrected/improved code (full snippet if small, only changed parts if large).

Reviews should be direct, compressed, and line-by-line when necessary — avoid long essays, focus on clarity and actionable fixes.`
    })
    return response.text;  // returning the AI's text output
  } catch (error) {
    console.error("Error generating response:", error);
    return "Something went wrong.";
  }
}

module.exports ={generateResponse};