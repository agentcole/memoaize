export type DisplayMode = "icon" | "text" | "both";

export interface PromptTemplateInterface {
  id: number;
  title: string;
  promptTemplate: string;
  description: string;
  icon: string;
  hasCustomInput: boolean;
  customInput?: string;
  active: boolean;
  autoPaste?: boolean;    // Option to automatically paste result to clipboard
  useStream?: boolean;    // Option to stream output directly to focused input
  displayMode?: DisplayMode; // How to display this prompt in the UI (defaults to "icon" if not specified)
}

export interface DroppedFiles {
  paths: string[];
  type: "files" | "folders" | "mixed";
}


export interface ActionItem {
    input: ActionIO;
    output: ActionIO;
    intention: string;
    call: "function" | "api" | "shell";
  }
  
  /**
   * Defines input and output of an action.
   * We let the LLM know what to expect in the next action
   */
  export interface ActionIO {
    type: "filepath" | "text";
    multiple?: boolean;
  }

  
  export enum ActionType {
      Function = "function",
      Api = "api",
      Shell = "shell",
      Agent = "agent"
  }
  
  export interface ActionInfo {
      type: ActionType;
      call: string;
      description: string;
  }
  
  export type ActionHandler = (action: ActionInfo) => Promise<void> | void;
  