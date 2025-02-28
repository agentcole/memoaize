// FloatingButton.tsx
import React, { useState, useRef, useEffect } from "react";
import { IconButton, Box, HStack, useDisclosure } from "@chakra-ui/react";
import { SettingsIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { useFlows } from "../../contexts/FlowsContext";
import { ProcessingOverlay } from "./ProcessingOverlay";
import { ActivePromptList } from "./ActivePromptList";
import { PromptTemplateInterface } from "../../../shared/interfaces/PromptTemplateInterface";

interface FloatingButtonProps {
  text: string;
  onProcess: (prompt: string) => Promise<void>;
}

export const FloatingButton: React.FC<FloatingButtonProps> = ({
  text,
  onProcess,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const {
    isOpen: isHovered,
    onOpen: onHoverStart,
    onClose: onHoverEnd,
  } = useDisclosure();
  const { flows } = useFlows();
  const activeFlows = flows.filter((flow) => flow.active);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout>();
  const autoCloseTimeoutRef = useRef<NodeJS.Timeout>();
  const lastInteractionRef = useRef<number>(Date.now());

  // Helper function to calculate text width based on font size and characters
  const calculateTextWidth = (text: string, fontSize = 14) => {
    // Average character width multiplier for UI fonts (varies by font)
    const charWidthFactor = fontSize * 0.6;
    
    // Calculate approximate width with a small buffer for rendering
    return Math.ceil(text.length * charWidthFactor) + 16;
  };

  // Calculate width based on active flows and their display modes
  const getWindowWidth = () => {
    if (isExpanded) return 400;
    
    if (isHovered) {
      // Base width for the expand button with padding
      let width = 44; 
      
      // Element spacing (gap between buttons)
      const spacing = 8;
      
      // Add width for each active flow
      activeFlows.forEach(flow => {
        const displayMode = flow.displayMode || "icon";
        
        switch (displayMode) {
          case "icon":
            width += 36 + spacing; // Icon button width + spacing
            break;
            
          case "text":
            // Text-only button with padding
            const textWidth = calculateTextWidth(flow.title);
            width += Math.min(textWidth + 16, 120) + spacing; // Text width + padding + spacing
            break;
            
          case "both":
            // Icon + text button
            const combinedWidth = calculateTextWidth(flow.title);
            // Icon (24px) + text width + padding + spacing
            width += Math.min(24 + combinedWidth + 24, 150) + spacing;
            break;
        }
      });
      
      // Add container padding and make sure it doesn't exceed max width
      return Math.min(width + 16, 400);
    }
    
    return 36; // Default collapsed width
  };

  // Handle window resize
  useEffect(() => {
    const resizeWindow = async () => {
      try {
        const width = getWindowWidth();
        const height = isExpanded ? 260 : 36;
        await window.electronAPI.resizeOverlay({ width, height });
      } catch (error) {
        console.error("Failed to resize window:", error);
      }
    };

    resizeWindow();
  }, [isExpanded, isHovered, activeFlows.length]);

  // Set up auto-close functionality
  useEffect(() => {
    // Start the auto-close timeout when component mounts
    startAutoCloseTimeout();

    // Set up event listeners to track interaction
    const trackInteraction = () => {
      lastInteractionRef.current = Date.now();
      // Reset the auto-close timeout whenever there's interaction
      startAutoCloseTimeout();
    };

    // Add event listeners for mouse and keyboard interactions
    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', trackInteraction);
      container.addEventListener('click', trackInteraction);
      container.addEventListener('keydown', trackInteraction);
    }

    // Clean up event listeners on unmount
    return () => {
      if (container) {
        container.removeEventListener('mousemove', trackInteraction);
        container.removeEventListener('click', trackInteraction);
        container.removeEventListener('keydown', trackInteraction);
      }
      
      if (autoCloseTimeoutRef.current) {
        clearTimeout(autoCloseTimeoutRef.current);
      }
    };
  }, []);

  const startAutoCloseTimeout = () => {
    // Clear any existing timeout
    if (autoCloseTimeoutRef.current) {
      clearTimeout(autoCloseTimeoutRef.current);
    }

    // Set a new timeout for auto-close (after 3 seconds of inactivity)
    autoCloseTimeoutRef.current = setTimeout(async () => {
      // Only close if there's been no interaction in the last 3 seconds
      if (Date.now() - lastInteractionRef.current >= 3000) {
        try {
          setIsExpanded(false);
          onHoverEnd();
          await window.electronAPI.closeOverlay();
        } catch (error) {
          console.error("Failed to auto-close overlay:", error);
        }
      }
    }, 3000);
  };

  const startTimeout = () => {
    closeTimeoutRef.current = setTimeout(async () => {
      try {
        setIsExpanded(false);
        onHoverEnd();
        await window.electronAPI.closeOverlay();
      } catch (error) {
        console.error("Failed to close overlay:", error);
      }
    }, 500);
  };

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    lastInteractionRef.current = Date.now();
    startAutoCloseTimeout();
    onHoverStart();
  };

  const handleMouseLeave = () => {
    if (!isExpanded) {
      startTimeout();
    }
  };

  const handleExpandClick = async () => {
    lastInteractionRef.current = Date.now();
    startAutoCloseTimeout();
    await window.electronAPI.focusOverlay();
    setIsExpanded(true);
  };

  const handleFlowClick = async (flow: PromptTemplateInterface) => {
    lastInteractionRef.current = Date.now();
    startAutoCloseTimeout();
    try {
      const prompt = `${flow.promptTemplate}\n\n${text}`;

      // Use streaming API if useStream is enabled
      await window.electronAPI.processSelectedText(prompt, {
        autoPaste: flow.autoPaste !== false, // Default to true if not specified
        useStream: flow.useStream,
      });
    } catch (error) {
      console.error("Failed to process text:", error);
    }
  };

  return (
    <Box
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      p={0.5}
      position="relative"
      width={`${getWindowWidth()}px`}
      height={isExpanded ? "260px" : "36px"}
      overflow="hidden"
      display="flex"
      alignItems="center"
      minHeight="36px"
      maxHeight={isExpanded ? "260px" : "36px"}
      transition="width 0.2s ease-in-out"
    >
      {isExpanded ? (
        <ProcessingOverlay
          text={text}
          onAbort={() => setIsExpanded(false)}
          onProcess={onProcess}
        />
      ) : (
        <HStack spacing={2} p={1} height="100%" minHeight="36px">
          {isHovered && (
            <ActivePromptList
              flows={activeFlows}
              onFlowClick={handleFlowClick}
            />
          )}
          <IconButton
            aria-label="Expand"
            icon={<ChevronRightIcon />}
            onClick={handleExpandClick}
            colorScheme="gray"
            size="sm"
            borderRadius="full"
            boxShadow="sm"
          />
        </HStack>
      )}
    </Box>
  );
};
