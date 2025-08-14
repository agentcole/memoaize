import axios from "axios";
import OpenAI from "openai";
import { OPENAI_MODEL, STORAGE_OPENAI_API_KEY } from "../shared/config";
import SafeElectronStore from "./db/safe-store";
import { ChatOpenAI } from "@langchain/openai";

import {
    PromptTemplate,
  } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";


// Common interface for all LLM requests
interface LLMRequestOptions {
  model?: string;
  stream?: boolean;
  images?: string[];
  format?: string;
  temperature?: number;
  maxTokens?: number;
}
export const openaiRequest = async (
  text: string, 
  options?: { 
    streaming?: boolean, 
    onChunk?: (chunk: string) => void 
  }
): Promise<string> => {
    const parser = new StringOutputParser();
    const store = SafeElectronStore.getInstance();
    const apikey = store.get(STORAGE_OPENAI_API_KEY);
  
    // Configure streaming if requested
    const model = new ChatOpenAI({
      model: OPENAI_MODEL,
      apiKey: apikey,
      streaming: options?.streaming || false
    });
  
    // TODO: be more precise about template
    const prompt = PromptTemplate.fromTemplate(
      `{text}`
    );
    
    // Handle streaming mode
    if (options?.streaming && options.onChunk) {
      let fullResponse = "";
      
      const run = model.pipe(parser);
      const streamingChain = RunnableSequence.from([prompt, run]);
      
      const stream = await streamingChain.stream({
        text
      });
      
      for await (const chunk of stream) {
        fullResponse += chunk;
        options.onChunk(chunk);
      }
      
      return fullResponse;
    } else {
      // Non-streaming path
      const run = await model.pipe(parser);
      const largeChain = RunnableSequence.from([prompt, run]);
      const response = await largeChain.invoke({
        text
      });
      return response;
    }
}


// Generic LLM function that can switch between providers
type LLMProvider = 'openai' | 'anthropic' | 'ollama';

// Helper function for handling streaming responses
async function* streamResponse(response: any) {
  for await (const chunk of response) {
    if (chunk.choices?.[0]?.delta?.content) {
      yield chunk.choices[0].delta.content;
    }
  }
}

// Error handling wrapper
async function withErrorHandling<T>(
  operation: () => Promise<T>, 
  errorMessage: string
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    console.error(`${errorMessage}:`, error);
    throw new Error(errorMessage);
  }
}

export {
  type LLMProvider,
  type LLMRequestOptions
};