
import { RunnableSequence } from "@langchain/core/runnables";

import {
  ChatPromptTemplate,
  MessagesPlaceholder,
  PromptTemplate,
} from "@langchain/core/prompts";
import { JsonOutputFunctionsParser } from "langchain/output_parsers";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";

import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
/**
 * // TODO: Make it agentic instead of simple call
 *
 */




import { StringOutputParser } from "@langchain/core/output_parsers";
import SafeElectronStore from "../db/safe-store";
import { getBashCommands } from "../utils/exec-utils";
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
export const askShellCommander = async (task: string, filepath: string): Promise<string[]> => {
  //   const commands = await findApplicationsAndCommands();
  const commands = await getBashCommands();
  const commandsList = commands.map((command) => command.name).join(", ");

  const store = SafeElectronStore.getInstance();
  const apikey = store.get('OPENAI_API_KEY');

  const model = new ChatOpenAI({
    model: "gpt-4o",
    apiKey: apikey
  });

//   const messages = [
//     new SystemMessage("Translate the following from English into Italian"),
//     new HumanMessage("hi!"),
//   ];

//   const chatresult = await model.invoke(messages);
//   const res = await parser.invoke(chatresult)


/**
 * Add an intent for the state
 * Add a chain of commands with debugging
 * Add input and output for a plan chain for the files
 */

// TODO: be more precise about output path e.g. should always be the same as input or default folder (setup)
  const prompt = PromptTemplate.fromTemplate(
    `Act as an expert bash, zsh, powershell, terminal and cmd professional. 
    You are currently using {OS} as operating system. Escape file path according to the OS.
    ### Commands
    Here is a list of available commands and applications: {commandsList}.
    ### Task
    Provide the commands for this task: {task}
    The file to use is: {filepath}
    ### Output format:
    Return a string of commands and nothing else to achieve the task.
    `
  );
//   const prompt = PromptTemplate.fromTemplate(
//     `Act as an expert bash, zsh, powershell, terminal and cmd professional. 
//     You are currently using {OS} as operating system.
//     If you need to install additional depencies set the state to update.
//     If you need additional steps to verify the command use plan.
//     ### Commands
//     Here is a list of available commands and applications: {commandsList}.
//     ### Functions
//     c_summarize: Summarize a text
//     c_textract: Extract text from all document files
//     c_analyse_iamge: Analyse image
//     ### Task
//     Provide the commands for this task: {task}?
//     The file to use is: {filepath}
//     ### Output format:
//     Return a string for the state ("update", "run", "plan", "function")
//     Return a string of commands and nothing else to achieve the task.
//     `
//   );

  const run = await model.pipe(parser);
  const largeChain = RunnableSequence.from([prompt, run]);
  const response = await largeChain.invoke({
    commandsList: commandsList,
    filepath: filepath,
    task: task,
    OS: osString // 'MacOS (with zsh)'
  });
  console.log(`Commands: ${commandsList}`);
  console.log(`GPT-4 Response: `, transformResponse(response));
  return transformResponse(response)
};

// export const askShellCommander = () => {
//     // Add OS specific calls
//     // Check for platform specific locations to:
//     // Find available applications
//     // Find available bins (commands)
//     // Save them into memory
//     //
//     // Ask GPT4 if the "Task" is possible to solve with the available commands
//     // Print the commands in a string

//     const model = new ChatOpenAI({ model: "gpt-4" });
//   };
