import React, { createContext, useContext, useReducer, ReactNode, useCallback, useEffect, useState } from "react";
import { PromptTemplateInterface } from "../../shared/interfaces/PromptTemplateInterface";

// Action types
type FlowAction =
  | { type: "set"; flows: PromptTemplateInterface[] }
  | { type: "added"; flow: PromptTemplateInterface }
  | { type: "changed"; flow: PromptTemplateInterface }
  | { type: "deleted"; id: number };

type FlowsState = PromptTemplateInterface[];

interface FlowsContextType {
  flows: FlowsState;
  isLoading: boolean;
  error: string | null;
  addFlow: (flow: Omit<PromptTemplateInterface, "id">) => Promise<void>;
  updateFlow: (flow: PromptTemplateInterface) => Promise<void>;
  deleteFlow: (id: number) => Promise<void>;
}

const FlowsContext = createContext<FlowsContextType | undefined>(undefined);

interface FlowsProviderProps {
  children: ReactNode;
}

const flowsReducer = (state: FlowsState, action: FlowAction): FlowsState => {
  switch (action.type) {
    case "set":
      return action.flows;
    case "added":
      return [...state, action.flow];
    case "changed":
      return state.map((flow) => (flow.id === action.flow.id ? action.flow : flow));
    case "deleted":
      return state.filter((flow) => flow.id !== action.id);
    default:
      return state;
  }
};

export const FlowsProvider: React.FC<FlowsProviderProps> = ({ children }) => {
  const [flows, dispatch] = useReducer(flowsReducer, []);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initial load of flows
  useEffect(() => {
    const loadFlows = async () => {
      try {
        const savedFlows = await window.electronAPI.getFlows();
        dispatch({ type: "set", flows: savedFlows });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load flows");
      } finally {
        setIsLoading(false);
      }
    };

    loadFlows();
  }, []);

  const addFlow = useCallback(async (flow: Omit<PromptTemplateInterface, "id">) => {
    try {
      const newFlow = {
        ...flow,
        id: Date.now(), // You might want to generate this on the main process instead
      };
      
      // First update the main process
      await window.electronAPI.updateFlows([...flows, newFlow]);
      
      // Then update local state
      dispatch({ type: "added", flow: newFlow });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add flow");
      throw err; // Re-throw to let the UI handle the error
    }
  }, [flows]);

  const updateFlow = useCallback(async (flow: PromptTemplateInterface) => {
    try {
      const updatedFlows = flows.map(f => f.id === flow.id ? flow : f);
      
      // First update the main process
      await window.electronAPI.updateFlows(updatedFlows);
      
      // Then update local state
      dispatch({ type: "changed", flow });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update flow");
      throw err;
    }
  }, [flows]);

  const deleteFlow = useCallback(async (id: number) => {
    try {
      const updatedFlows = flows.filter(f => f.id !== id);
      
      // First update the main process
      await window.electronAPI.updateFlows(updatedFlows);
      
      // Then update local state
      dispatch({ type: "deleted", id });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete flow");
      throw err;
    }
  }, [flows]);

  const value = {
    flows,
    isLoading,
    error,
    addFlow,
    updateFlow,
    deleteFlow,
  };

  return <FlowsContext.Provider value={value}>{children}</FlowsContext.Provider>;
};

export const useFlows = (): FlowsContextType => {
  const context = useContext(FlowsContext);
  if (context === undefined) {
    throw new Error("useFlows must be used within a FlowsProvider");
  }
  return context;
};

export default FlowsProvider;