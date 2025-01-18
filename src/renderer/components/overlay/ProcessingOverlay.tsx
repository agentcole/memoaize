//ProcessingOverlay.tsx
import React, { FC, useCallback, useState, useRef } from 'react';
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
    setIsLoading(true);
    
    try {
      const prompt = `${customPrompt}\n\n${text}`;
      await window.electronAPI.processSelectedText(prompt);
      await onProcess(prompt);
    } catch (error) {
      console.error('Failed to process text:', error);
    } finally {
      setIsLoading(false);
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