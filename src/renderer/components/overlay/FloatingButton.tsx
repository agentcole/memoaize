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
  const { isOpen: isHovered, onOpen: onHoverStart, onClose: onHoverEnd } = useDisclosure();
  const { flows } = useFlows();
  const activeFlows = flows.filter(flow => flow.active);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout>();

  // Calculate width based on active flows
  const getWindowWidth = () => {
    if (isExpanded) return 400;
    if (isHovered) return Math.min(36 + (activeFlows.length + 1) * 40, 400); // +1 for expand button
    return 36;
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
    onHoverStart();
  };

  const handleMouseLeave = () => {
    if (!isExpanded) {
      startTimeout();
    }
  };

  const handleExpandClick = () => {
    setIsExpanded(true);
  };

  const handleFlowClick = async (flow: PromptTemplateInterface) => {
    try {
      const prompt = `${flow.promptTemplate}\n\n${text}`;
      await window.electronAPI.processSelectedText(prompt);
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
          {isHovered && <ActivePromptList flows={activeFlows} onFlowClick={handleFlowClick} />}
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