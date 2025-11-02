import 'dotenv/config';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';

console.log("Testing key:", process.env.GOOGLE_API_KEY ? "✅ Found" : "❌ Missing");

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-pro",
  apiKey: process.env.GOOGLE_API_KEY,
});

const response = await model.invoke("Say hello");
console.log("Response:", response.content);
