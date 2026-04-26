const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { message, language } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.json({ 
        reply: `This is a mock response because GEMINI_API_KEY is not set in the backend environment. You said: "${message}". Please add your Gemini API key to use the real AI advisor!` 
      });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash"});
    
    const prompt = `You are a helpful agricultural advisor for a farmer. 
    Please respond to the following question in ${language || 'English'}: ${message}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({ reply: text });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
