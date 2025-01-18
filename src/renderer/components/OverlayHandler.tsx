import React, { useCallback, useEffect, useRef, useState } from "react";
import { Box, ChakraProvider, theme } from "@chakra-ui/react";
import LoadingOverlay from "./LoadingOverlay";
import { FloatingButton } from "./overlay/FloatingButton";

const OverlayHandler = () => {
  const [text, setText] = useState("");

  // Using ref to prevent unnecessary re-renders
  const isProcessingRef = useRef(false);

  useEffect(() => {
    const checkClipboard = async () => {
      if (isProcessingRef.current) return;

      try {
        const selectedText = await window.electronAPI.getClipboard();
        if (selectedText?.trim()) {
          setText(selectedText);
        }
      } catch (error) {
        console.error("Error getting clipboard text:", error);
      }
    };

    // Initial check
    checkClipboard();
  }, []); // Only run once on mount

  const handleAbort = useCallback(async () => {
    try {
      await window.electronAPI.closeOverlay();
    } catch (error) {
      console.error("Error aborting:", error);
    }
  }, []);

  const handleProcess = useCallback(async (prompt: string) => {
    if (isProcessingRef.current) return;

    isProcessingRef.current = true;
    try {
      const processed = await window.electronAPI.processSelectedText(prompt);
      setText(processed);
    } catch (error) {
      console.error("Error processing:", error);
    } finally {
      isProcessingRef.current = false;
    }
  }, []);

  // Only render if we have text
  // if (!text) return null;

  return (
    <ChakraProvider theme={theme}>
      {/* <LoadingOverlay
        text={text}
        onAbort={handleAbort}
        onProcess={handleProcess}
      /> */}
      <FloatingButton text={text} onProcess={handleProcess} />
    </ChakraProvider>
  );
};

export default OverlayHandler;
