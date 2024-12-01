const express = require("express");
const router = express.Router();
const axios = require("axios");

const OPENAI_API_KEY = process.env.OPENAI_API_KEY; // Ensure to use a valid OpenAI API key

// Temporary in-memory storage for session (you can use a database for persistence)
let conversationHistory = [];

router.post("/", async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ reply: "Please provide a message." });
  }

  try {
    // Add the user's message to the conversation history
    conversationHistory.push({ role: "user", content: message });
    console.log(message);
    // Send request to OpenAI to act as a mental health specialist with context
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo", // You can replace with "gpt-4" for better results
        messages: [
          {
            role: "system",
            content:
              "You are a compassionate psychiatrist or mental health specialist. Respond empathetically and professionally to the user's queries about mental health or emotional well-being. Provide supportive, non-judgmental, and thoughtful responses to the user. Make it as humanly as possible. You need to respond concisely. As short as possible",
          },
          // Include all past messages (history) in the conversation context
          ...conversationHistory,
        ],
        max_tokens: 150, // Adjust as needed for more detailed responses
        temperature: 0.7, // Adjust to control the creativity of the responses
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
      }
    );

    const botResponse = response.data.choices[0].message.content;
    console.log("Bot response:", botResponse); // Log for debugging

    // Add the bot's response to the conversation history
    conversationHistory.push({ role: "assistant", content: botResponse });

    // Send the response back to the client
    res.json({ reply: botResponse });
  } catch (error) {
    console.error("Error with OpenAI API:", error);
    res
      .status(500)
      .json({ reply: "Something went wrong while processing your request." });
  }
});

module.exports = router;