const { generateContent, callAi } = require("../services/ai.service");

module.exports.getReview = async (req, res) => {
   try {
      const code = req.body.code;

      if (!code) {
         return res.status(400).json({ error: "Code is required" });
      } 

      const response = await callAi(code);

      res.json({ response });
   } catch (err) {
      console.error("AI service error:", err);
      res.status(500).json({ error: "Failed to generate AI response" });
   }
};
