import { ActionInfo, ActionType, ActionItem, ActionHandler } from "../shared/interfaces/PromptTemplateInterface";

const handleApiAction = async (action: ActionInfo) => {
    try {
        // Async API handling logic
    } catch (error) {
        console.error(`Failed to handle API action: ${action.description}`, error);
    }
}

const handleFunctionAction = async (action: ActionInfo) => {
    try {
        // Async Function handling logic
    } catch (error) {
        console.error(`Failed to handle Function action: ${action.description}`, error);
    }
}

const handleShellAction = async (action: ActionInfo) => {
    try {
        // Async Shell handling logic
    } catch (error) {
        console.error(`Failed to handle Shell action: ${action.description}`, error);
    }
}

const handleAgentAction = async (action: ActionInfo) => {
    try {
        // Async Transform handling logic
    } catch (error) {
        console.error(`Failed to handle Transform action: ${action.description}`, error);
    }
}


const actionHandlers: Record<ActionType, ActionHandler> = {
    [ActionType.Api]: handleApiAction,
    [ActionType.Function]: handleFunctionAction,
    [ActionType.Shell]: handleShellAction,
    [ActionType.Agent]: handleAgentAction

};

export const handleAction = async (action: ActionInfo) => {
    const handler = actionHandlers[action.type];
    if (handler) {
        await handler(action);
    } else {
        throw new Error(`No handler found for action type: ${action.type}`);
    }
}

const mockActionQueue: ActionItem[] = [
  {
    input: {
      type: "filepath",
      multiple: true,
    },
    output: {
      type: "text",
      multiple: false,
    },
    intention: "Convert files to text",
    call: "function",
  },
  {
    input: {
      type: "text",
      multiple: true,
    },
    output: {
      type: "text",
      multiple: true,
    },
    intention: "Process multiple text inputs",
    call: "api",
  },
  {
    input: {
      type: "filepath",
      multiple: false,
    },
    output: {
      type: "filepath",
      multiple: false,
    },
    intention: "Move a single file",
    call: "shell",
  },
  {
    input: {
      type: "text",
      multiple: false,
    },
    output: {
      type: "text",
      multiple: false,
    },
    intention: "Analyze a single text input",
    call: "function",
  },
  {
    input: {
      type: "filepath",
      multiple: true,
    },
    output: {
      type: "filepath",
      multiple: true,
    },
    intention: "Backup multiple files",
    call: "shell",
  },
  {
    input: {
      type: "text",
      multiple: true,
    },
    output: {
      type: "filepath",
      multiple: true,
    },
    intention: "Save texts to files",
    call: "api",
  },
];
