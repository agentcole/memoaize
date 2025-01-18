// import axios from "axios";
// import OpenAI from "openai";
// import Anthropic from "@anthropic-ai/sdk";
// import { 
//   OPENAI_API_KEY, 
//   ANTHROPIC_API_KEY,
//   OPENAI_MODEL,
//   OPENAI_TRANSLATION_MODEL,
//   CLAUDE_MODEL 
// } from "../shared/config";

// // Initialize clients
// const openai = new OpenAI({ apiKey: OPENAI_API_KEY });
// const anthropic = new Anthropic({ apiKey: ANTHROPIC_API_KEY });

// // Common interface for all LLM requests
// interface LLMRequestOptions {
//   model?: string;
//   stream?: boolean;
//   images?: string[];
//   format?: string;
//   temperature?: number;
//   maxTokens?: number;
// }

// // OpenAI Functions
// async function openaiRequest(
//   prompt: string | { prompt: string }, 
//   options: LLMRequestOptions = {}
// ): Promise<string> {
//   const defaultOptions = {
//     model: OPENAI_MODEL,
//     temperature: 0.7,
//     max_tokens: 1000,
//     stream: false
//   };

//   const promptText = typeof prompt === 'string' ? prompt : prompt.prompt;

//   try {
//     const response = await openai.chat.completions.create({
//       model: options.model || defaultOptions.model,
//       messages: [{ role: "user", content: promptText }],
//       temperature: options.temperature || defaultOptions.temperature,
//       max_tokens: options.maxTokens || defaultOptions.max_tokens,
//       stream: options.stream || defaultOptions.stream
//     });

//     // Handle streaming if enabled
//     if (options.stream) {
//       // Implementation depends on how you want to handle streams
//       throw new Error("Streaming not implemented");
//     }

//     return response.choices[0].message.content || "";
//   } catch (error) {
//     console.error("OpenAI API Error:", error);
//     throw new Error("Failed to fetch from OpenAI API");
//   }
// }

// async function openaiTranslateRequest(
//   prompt: string, 
//   options: LLMRequestOptions = {}
// ): Promise<string> {
//   return openaiRequest(
//     {
//       prompt: `
//         Translate this from German to English:
//         German: ${prompt}
//         English:`
//     },
//     { 
//       ...options, 
//       model: OPENAI_TRANSLATION_MODEL,
//       temperature: 0.3 // Lower temperature for more consistent translations
//     }
//   );
// }

// // Anthropic Functions
// async function anthropicRequest(
//   prompt: string | { prompt: string }, 
//   options: LLMRequestOptions = {}
// ): Promise<string> {
//   const defaultOptions = {
//     model: CLAUDE_MODEL,
//     temperature: 0.7,
//     max_tokens: 1000,
//     stream: false
//   };

//   const promptText = typeof prompt === 'string' ? prompt : prompt.prompt;

//   try {
//     const response = await anthropic.messages.create({
//       model: options.model || defaultOptions.model,
//       max_tokens: options.maxTokens || defaultOptions.max_tokens,
//       temperature: options.temperature || defaultOptions.temperature,
//       messages: [{ role: "user", content: promptText }],
//     });

//     return response.content[0].text;
//   } catch (error) {
//     console.error("Anthropic API Error:", error);
//     throw new Error("Failed to fetch from Anthropic API");
//   }
// }

// async function anthropicTranslateRequest(
//   prompt: string, 
//   options: LLMRequestOptions = {}
// ): Promise<string> {
//   return anthropicRequest(
//     {
//       prompt: `
//         Translate this from German to English:
//         German: ${prompt}
//         English:`
//     },
//     { 
//       ...options,
//       temperature: 0.3 // Lower temperature for more consistent translations
//     }
//   );
// }

// // Generic LLM function that can switch between providers
// type LLMProvider = 'openai' | 'anthropic' | 'ollama';

// async function llmRequest(
//   prompt: string | { prompt: string },
//   provider: LLMProvider = 'openai',
//   options: LLMRequestOptions = {}
// ): Promise<string> {
//   switch (provider) {
//     case 'openai':
//       return openaiRequest(prompt, options);
//     case 'anthropic':
//       return anthropicRequest(prompt, options);
//     case 'ollama':
//       return ollamaRequest(prompt, options);
//     default:
//       throw new Error(`Unknown provider: ${provider}`);
//   }
// }

// // Helper function for handling streaming responses
// async function* streamResponse(response: any) {
//   for await (const chunk of response) {
//     if (chunk.choices?.[0]?.delta?.content) {
//       yield chunk.choices[0].delta.content;
//     }
//   }
// }

// // Error handling wrapper
// async function withErrorHandling<T>(
//   operation: () => Promise<T>, 
//   errorMessage: string
// ): Promise<T> {
//   try {
//     return await operation();
//   } catch (error) {
//     console.error(`${errorMessage}:`, error);
//     throw new Error(errorMessage);
//   }
// }

// export {
//   llmRequest,
//   openaiRequest,
//   openaiTranslateRequest,
//   anthropicRequest,
//   anthropicTranslateRequest,
//   type LLMProvider,
//   type LLMRequestOptions
// };