const {
  BedrockRuntimeClient,
  InvokeModelCommand,
} = require('@aws-sdk/client-bedrock-runtime');

const {
  LexRuntimeV2Client,
  RecognizeTextCommand,
} = require('@aws-sdk/client-lex-runtime-v2');

const {
  ComprehendClient,
  DetectSentimentCommand,
  DetectKeyPhrasesCommand,
} = require('@aws-sdk/client-comprehend');

// Initialize AWS clients
const bedrockClient = new BedrockRuntimeClient({ region: process.env.AWS_REGION });
const lexClient = new LexRuntimeV2Client({ region: process.env.AWS_REGION });
const comprehendClient = new ComprehendClient({ region: process.env.AWS_REGION });

class AIService {
  // Bedrock AI for advanced reasoning and responses
  async generateAIResponse(prompt) {
    try {
      const command = new InvokeModelCommand({
        modelId: 'anthropic.claude-v2',
        contentType: 'application/json',
        accept: 'application/json',
        body: JSON.stringify({
          prompt: `\n\nHuman: ${prompt}\n\nAssistant:`,
          max_tokens_to_sample: 300,
          temperature: 0.7,
        }),
      });

      const response = await bedrockClient.send(command);
      const result = JSON.parse(new TextDecoder().decode(response.body));
      return result.completion;
    } catch (error) {
      console.error('Error in generateAIResponse:', error);
      throw error;
    }
  }

  // Lex chatbot for structured conversations
  async processChatMessage(message, sessionId) {
    try {
      const command = new RecognizeTextCommand({
        botId: process.env.LEX_BOT_ID,
        botAliasId: process.env.LEX_BOT_ALIAS_ID,
        localeId: 'en_US',
        sessionId,
        text: message,
      });

      const response = await lexClient.send(command);
      return {
        message: response.messages[0]?.content,
        intent: response.interpretations[0]?.intent?.name,
      };
    } catch (error) {
      console.error('Error in processChatMessage:', error);
      throw error;
    }
  }

  // Comprehend for sentiment analysis and key phrase extraction
  async analyzeSentiment(text) {
    try {
      const command = new DetectSentimentCommand({
        Text: text,
        LanguageCode: 'en',
      });

      const response = await comprehendClient.send(command);
      return {
        sentiment: response.Sentiment,
        sentimentScores: response.SentimentScore,
      };
    } catch (error) {
      console.error('Error in analyzeSentiment:', error);
      throw error;
    }
  }

  async extractKeyPhrases(text) {
    try {
      const command = new DetectKeyPhrasesCommand({
        Text: text,
        LanguageCode: 'en',
      });

      const response = await comprehendClient.send(command);
      return response.KeyPhrases.map(phrase => ({
        text: phrase.Text,
        score: phrase.Score,
      }));
    } catch (error) {
      console.error('Error in extractKeyPhrases:', error);
      throw error;
    }
  }
}

module.exports = new AIService();