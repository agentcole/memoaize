// OverlayContext.tsx
import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface Position {
  x: number;
  y: number;
}

interface OverlayContextType {
  isProcessing: boolean;
  processingPosition: Position | null;
  isSuccess: boolean;
  startProcessing: (position: Position) => void;
  finishProcessing: (success: boolean) => void;
  resetState: () => void;
}

const OverlayContext = createContext<OverlayContextType | undefined>(undefined);

export const OverlayProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingPosition, setProcessingPosition] = useState<Position | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const startProcessing = useCallback((position: Position) => {
    setIsProcessing(true);
    setProcessingPosition(position);
    setIsSuccess(false);
  }, []);

  const finishProcessing = useCallback((success: boolean) => {
    setIsProcessing(false);
    setIsSuccess(success);
    // Auto-reset success state after animation
    if (success) {
      setTimeout(() => {
        setIsSuccess(false);
        setProcessingPosition(null);
      }, 1500);
    }
  }, []);

  const resetState = useCallback(() => {
    setIsProcessing(false);
    setProcessingPosition(null);
    setIsSuccess(false);
  }, []);

  return (
    <OverlayContext.Provider 
      value={{
        isProcessing,
        processingPosition,
        isSuccess,
        startProcessing,
        finishProcessing,
        resetState
      }}
    >
      {children}
    </OverlayContext.Provider>
  );
};

export const useOverlay = () => {
  const context = useContext(OverlayContext);
  if (!context) {
    throw new Error('useOverlay must be used within OverlayProvider');
  }
  return context;
};