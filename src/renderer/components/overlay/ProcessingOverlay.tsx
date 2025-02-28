//ProcessingOverlay.tsx
import React, { FC, useCallback, useState, useRef, useEffect } from 'react';
import {
  Box,
  Input,
  VStack,
  HStack,
  IconButton,
  Button,
  useOutsideClick,
  Spinner,
  Text,
} from '@chakra-ui/react';
import { CloseIcon, CheckIcon } from '@chakra-ui/icons';
import TextSection from './TextSection';


interface ProcessingOverlayProps {
  text: string;
  onAbort: () => void;
  onProcess: (prompt: string) => Promise<void>;
}

export const ProcessingOverlay: FC<ProcessingOverlayProps> = ({ 
  text, 
  onAbort, 
  onProcess 
}) => {
  const [customPrompt, setCustomPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const lastInteractionRef = useRef<number>(Date.now());
  const autoCloseTimeoutRef = useRef<NodeJS.Timeout>();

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
    const container = ref.current;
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

    // Only set the auto-close timeout if not loading
    if (!isLoading) {
      // Set a new timeout for auto-close (after 3 seconds of inactivity)
      autoCloseTimeoutRef.current = setTimeout(() => {
        // Only close if there's been no interaction in the last 3 seconds
        if (Date.now() - lastInteractionRef.current >= 3000) {
          handleClose();
        }
      }, 3000);
    }
  };

  useOutsideClick({
    ref: ref,
    handler: () => {
      if (!isLoading) {
        onAbort();
      }
    },
  });

  const handleCustomPrompt = async () => {
    if (!customPrompt.trim()) return;
    lastInteractionRef.current = Date.now();
    setIsLoading(true);
    
    // Clear the auto-close timeout when processing starts
    if (autoCloseTimeoutRef.current) {
      clearTimeout(autoCloseTimeoutRef.current);
    }
    
    try {
      const prompt = `${customPrompt}\n\n${text}`;
      // await window.electronAPI.processSelectedText(prompt);
      await onProcess(prompt);
    } catch (error) {
      console.error('Failed to process text:', error);
    } finally {
      setIsLoading(false);
      // Restart the auto-close timeout when processing completes
      startAutoCloseTimeout();
    }
  };

  const handleClose = useCallback(async () => {
    try {
      await window.electronAPI.closeOverlay();
    } catch (error) {
      console.error("Error closing overlay:", error);
    }
  }, []);

  return (
    <Box
      ref={ref}
      bg="white"
      boxShadow="lg"
      borderRadius="md"
      p={4}
      width="100%"
      height="100%"
      overflow="hidden"
    >
      <VStack spacing={4} align="stretch" h="100%">
        <HStack justifyContent="flex-end">
          <IconButton
            aria-label="Close"
            icon={<CloseIcon />}
            size="sm"
            onClick={handleClose}
            isDisabled={isLoading}
          />
        </HStack>

        <Box flex="1" overflowY="auto" px={2}>
          <TextSection title="Original" content={text} onCopy={() => {}} />
        </Box>

        {isLoading ? (
          <Box textAlign="center" py={4}>
            <Spinner size="lg" />
            <Text mt={2}>Processing...</Text>
          </Box>
        ) : (
          <HStack>
            <Input
              placeholder="Enter custom prompt..."
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              size="sm"
            />
            <IconButton
              aria-label="Submit custom prompt"
              icon={<CheckIcon />}
              onClick={handleCustomPrompt}
              size="sm"
              colorScheme="green"
            />
          </HStack>
        )}
      </VStack>
    </Box>
  );
};