import axios from "axios";
import fs from "fs";
import { OLLAMA_HOST, OLLAMA_LLM_MODEL, OLLAMA_TRANSLATION_MODEL, OLLAMA_VISION_MODEL, STORAGE_OLLAMA_HOST } from "../shared/config";
import SafeElectronStore from "./db/safe-store";


interface OllamaRequestOptions {
  model?: string;
  stream?: boolean;
  images?: string[];
  format?: string;
}

async function llmRequest(
  prompt: string, 
  options?: { 
    format?: string, 
    streaming?: boolean, 
    onChunk?: (chunk: string) => void 
  }
): Promise<any> {
  return ollamaRequest(prompt, { 
    model: OLLAMA_LLM_MODEL, 
    format: options?.format,
    stream: options?.streaming,
    onChunk: options?.onChunk
  });
}

async function ollamaRequest(
  prompt: string | { prompt: string }, 
  options: OllamaRequestOptions & { onChunk?: (chunk: string) => void } = {}
): Promise<any> {
  const defaultOptions: OllamaRequestOptions = {
    model: OLLAMA_LLM_MODEL,
    stream: options.stream,
  };

  const store = SafeElectronStore.getInstance();
  const ollamaCustom = store.get(STORAGE_OLLAMA_HOST);

  const url = `${ollamaCustom || OLLAMA_HOST}/api/generate`;
  const requestOptions = {
    ...defaultOptions,
    ...options,
    prompt,
  };

  // Handle streaming mode if requested
  if (options.stream && options.onChunk) {
    let fullResponse = "";
    
    try {
      const response = await axios.post(url, requestOptions, {
        responseType: 'stream'
      });
      
      return new Promise((resolve, reject) => {
        response.data.on('data', (chunk: Buffer) => {
          try {
            const lines = chunk.toString().split('\n').filter(line => line.trim() !== '');
            
            for (const line of lines) {
              const parsed = JSON.parse(line);
              if (parsed.response) {
                fullResponse += parsed.response;
                options.onChunk!(parsed.response);
              }
            }
          } catch (error) {
            console.error('Error parsing streaming chunk:', error);
          }
        });
        
        response.data.on('end', () => {
          resolve(fullResponse);
        });
        
        response.data.on('error', (err: Error) => {
          reject(err);
        });
      });
    } catch (error) {
      console.error('Streaming request failed:', error);
      throw error;
    }
  } else {
    // Non-streaming mode
    console.log("OPTIONS", requestOptions);
    
    const response = await axios.post(url, requestOptions);
    
    if (response.status === 200) {
      const res = await response.data;
      return res["response"];
    } else {
      throw new Error("Failed to fetch from the API");
    }
  }
}

export {
  llmRequest,
  ollamaRequest,
};