import React, { useState, useRef, useEffect } from "react";
import { IconButton, Box, HStack, useDisclosure } from "@chakra-ui/react";
import { ChatIcon, SettingsIcon, StarIcon } from "@chakra-ui/icons";
import { ProcessingOverlay } from "../ProcessingOverlay";
import FlowIconList from "../../flows/FlowIconList";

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
  const mousePositionRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout>();


  // Handle window resize
  useEffect(() => {
    const resizeWindow = async (width: number, height: number) => {
      try {
        await window.electronAPI.resizeOverlay({ width, height });
      } catch (error) {
        console.error("Failed to resize window:", error);
      }
    };

    if (isExpanded) {
      
      resizeWindow(400, 260);
    } else if (isHovered) {
      resizeWindow(128, 36);
    } else {
      resizeWindow(36, 36);
    }
  }, [isExpanded, isHovered]);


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
  

  const handleMouseEnter = (event: React.MouseEvent) => {
    // Clear any pending close timeouts when mouse enters the window
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = undefined;
    }

    mousePositionRef.current = { x: event.clientX, y: event.clientY };
    onHoverStart();
  };

  const handleMouseLeave = async (event: React.MouseEvent) => {
    const container = containerRef.current?.getBoundingClientRect();
    if (!container) return;

    // Start close timeout when mouse leaves the window
    if(!isExpanded) {
      startTimeout(); // Close after 2 seconds of mouse being outside the window

    }
  };

  const handleIconClick = async (type: "process" | "settings" | "favorite") => {
    if (type === "process") {
      setIsExpanded(true);
    } else {
      try {
        // await window.electronAPI.sendEvent(type);
      } catch (error) {
        console.error(`Failed to send ${type} event:`, error);
      }
    }
  };
  // Cleanup timeouts
  useEffect(() => {
    startTimeout();
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  return (
    <Box
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      p={0.5}
      position="relative"
      width={isExpanded ? "400px" : "auto"}
      height={isExpanded ? "260px" : "36px"}
      // transition="all 0.2s ease-in-out"
      overflow="hidden"
      display="flex"
      alignItems="center"
      minHeight="36px"
      maxHeight={isExpanded ? "260px" : "36px"}
    >
      {isExpanded ? (
        <ProcessingOverlay
          text={text}
          onAbort={() => setIsExpanded(false)}
          onProcess={onProcess}
        />
      ) : (
        <HStack
          spacing={2}
          p={1}
          width="100%"
          height="100%"
          minHeight="36px"
          flexShrink={0}
          overflow="visible"
        >
          <IconButton
            aria-label="Chat"
            icon={<ChatIcon />}
            onClick={() => handleIconClick("process")}
            colorScheme="gray"
            size="sm"
            borderRadius="full"
            boxShadow="sm"
            flexShrink={0}
          />
          {isHovered && (
            <>
            <FlowIconList />
              {/* <IconButton
                aria-label="Settings"
                icon={<SettingsIcon />}
                onClick={() => handleIconClick("settings")}
                colorScheme="gray"
                size="sm"
                borderRadius="full"
                boxShadow="sm"
                flexShrink={0}
              />
              <IconButton
                aria-label="Favorite"
                icon={<StarIcon />}
                onClick={() => handleIconClick("favorite")}
                colorScheme="gray"
                size="sm"
                borderRadius="full"
                boxShadow="sm"
                flexShrink={0}
              /> */}
            </>
          )}
        </HStack>
      )}
    </Box>
  );
};
