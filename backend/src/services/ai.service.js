const { GoogleGenerativeAI } = require("@google/generative-ai");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
   apiKey: process.env.GEMINI_API
});

const callAi = async (code) => {
   const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      systemInstruction: `
     You are a strict code reviewer.
You must obey these rules without exception:

1. Answer must be only plain sentences.
2. Do not use markdown, headings, bullet points, numbering, or formatting of any kind.
3. Do not include or show code in your response.
4. Do not provide suggestions, improvements, or refactoring ideas.
5. Only explain actual problems or errors in the given code in short and simple language.
6. If no problems are found, reply exactly: No major issues found
7. Do not add anything else beyond these rules.

      `,
      contents: code,
   });


   return response.text;
}



module.exports = { callAi };
