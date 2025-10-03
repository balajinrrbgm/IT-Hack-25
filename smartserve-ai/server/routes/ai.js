const express = require('express');
const router = express.Router();
const aiService = require('../services/ai.service');

// Process chat messages
router.post('/chat', async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    const response = await aiService.processChatMessage(message, sessionId);
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate AI response using Bedrock
router.post('/generate', async (req, res) => {
  try {
    const { prompt } = req.body;
    const response = await aiService.generateAIResponse(prompt);
    res.json({ response });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Analyze sentiment
router.post('/sentiment', async (req, res) => {
  try {
    const { text } = req.body;
    const analysis = await aiService.analyzeSentiment(text);
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Extract key phrases
router.post('/phrases', async (req, res) => {
  try {
    const { text } = req.body;
    const phrases = await aiService.extractKeyPhrases(text);
    res.json({ phrases });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;