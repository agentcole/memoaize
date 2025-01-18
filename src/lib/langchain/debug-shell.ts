
import { RunnableSequence } from "@langchain/core/runnables";
import {
  PromptTemplate,
} from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";

import { StringOutputParser } from "@langchain/core/output_parsers";
import SafeElectronStore from "../db/safe-store";
import { osString } from "../utils/get-os";

const parser = new StringOutputParser();
export const transformResponse = (response: string): string[] => {
    return response
      .replace(/```[\s\S]*?\n/, '') // Remove the opening triple backticks and any language identifier
      .replace(/```$/, '') // Remove the closing triple backticks
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0); // Filter out any empty lines
  };
export const askDebugger = async (command: string, error: string): Promise<string[]> => {
  const store = SafeElectronStore.getInstance();
  const apikey = store.get('OPENAI_API_KEY');

  const model = new ChatOpenAI({
    model: "gpt-4o",
    apiKey: apikey
  });

// TODO: be more precise about output path e.g. should always be the same as input or default folder (setup)
  const prompt = PromptTemplate.fromTemplate(
    `Act as an expert bash, zsh, powershell, terminal and cmd professional. 
    You are currently using {OS} as operating system. Escape file path according to the OS.
    ### Debug task
    From running this command: {command}
    Try to debug the error: {error}
    ### Output format:
    Return a string of commands and nothing else to achieve the task.
    `
  );

//   );

  const run = await model.pipe(parser);
  const largeChain = RunnableSequence.from([prompt, run]);
  const response = await largeChain.invoke({
    command, 
    error,
    OS: osString // 'MacOS (with zsh)'
  });
  console.log(`GPT-4 Response: `, transformResponse(response));
  return transformResponse(response)
};
