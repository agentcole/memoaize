export interface PromptTemplateInterface {
  id: number;
  title: string;
  promptTemplate: string;
  description: string;
  icon: string;
  hasCustomInput: boolean;
  customInput?: string
  active: boolean;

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
  