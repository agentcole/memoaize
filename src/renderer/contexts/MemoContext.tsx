// TODO: add memory

import React, { createContext, useContext, useReducer, ReactNode, useCallback, useEffect, useState } from "react";
import { MemoInterface } from "../../shared/interfaces/MemoInterfaces";

// Action types
type MemoAction =
  | { type: "set"; memos: MemoInterface[] }
  | { type: "added"; memo: MemoInterface }
  | { type: "changed"; memo: MemoInterface }
  | { type: "deleted"; id: number };

type MemosState = MemoInterface[];

interface MemosContextType {
  memos: MemosState;
  isLoading: boolean;
  error: string | null;
  addMemo: (memo: Omit<MemoInterface, "id">) => Promise<void>;
  updateMemo: (memo: MemoInterface) => Promise<void>;
  deleteMemo: (id: number) => Promise<void>;
}

const MemosContext = createContext<MemosContextType | undefined>(undefined);

interface MemosProviderProps {
  children: ReactNode;
}

const memosReducer = (state: MemosState, action: MemoAction): MemosState => {
  switch (action.type) {
    case "set":
      return action.memos;
    case "added":
      return [...state, action.memo];
    case "changed":
      return state.map((memo) => (memo.id === action.memo.id ? action.memo : memo));
    case "deleted":
      return state.filter((memo) => memo.id !== action.id);
    default:
      return state;
  }
};

export const MemosProvider: React.FC<MemosProviderProps> = ({ children }) => {
  const [memos, dispatch] = useReducer(memosReducer, []);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initial load of memos
  useEffect(() => {
    const loadMemos = async () => {
      try {
        const savedMemos = await window.electronAPI.getMemos();
        dispatch({ type: "set", memos: savedMemos });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load memos");
      } finally {
        setIsLoading(false);
      }
    };

    loadMemos();
  }, []);

  const addMemo = useCallback(async (memo: Omit<MemoInterface, "id">) => {
    try {
      const newMemo = {
        ...memo,
        id: Date.now(), // You might want to generate this on the main process instead
      };
      
      // First update the main process
      await window.electronAPI.updateMemos([...memos, newMemo]);
      
      // Then update local state
      dispatch({ type: "added", memo: newMemo });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add memo");
      throw err; // Re-throw to let the UI handle the error
    }
  }, [memos]);

  const updateMemo = useCallback(async (memo: MemoInterface) => {
    try {
      const updatedMemos = memos.map(f => f.id === memo.id ? memo : f);
      
      // First update the main process
      await window.electronAPI.updateMemos(updatedMemos);
      
      // Then update local state
      dispatch({ type: "changed", memo });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update memo");
      throw err;
    }
  }, [memos]);

  const deleteMemo = useCallback(async (id: number) => {
    try {
      const updatedMemos = memos.filter(f => f.id !== id);
      
      // First update the main process
      await window.electronAPI.updateMemos(updatedMemos);
      
      // Then update local state
      dispatch({ type: "deleted", id });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete memo");
      throw err;
    }
  }, [memos]);

  const value = {
    memos,
    isLoading,
    error,
    addMemo,
    updateMemo,
    deleteMemo,
  };

  return <MemosContext.Provider value={value}>{children}</MemosContext.Provider>;
};

export const useMemos = (): MemosContextType => {
  const context = useContext(MemosContext);
  if (context === undefined) {
    throw new Error("useMemos must be used within a MemosProvider");
  }
  return context;
};

export default MemosProvider;