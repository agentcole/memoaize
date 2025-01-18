// ProcessingOverlay.tsx
import React, { FC, useCallback, useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  Input,
  VStack,
  HStack,
  Text,
  useOutsideClick,
  Tooltip,
  Spinner,
  useToast,
  Collapse,
} from '@chakra-ui/react';
import { 
  CheckIcon, 
  ArrowForwardIcon,
  ChatIcon,
  CloseIcon,
  EditIcon,
  CopyIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from '@chakra-ui/icons';
import { TextSection } from './TextSection';
import FlowPalette from '../flows/FlowPalette';
import FlowList from '../flows/FlowList';

export const PREDEFINED_PROMPTS = [
    {
      icon: <ArrowForwardIcon />,
      label: 'Autocorrect',
      prompt: 'Please correct any spelling or grammar mistakes in the following text:'
    },
    {
      icon: <ChatIcon />,
      label: 'Translate',
      prompt: 'Translate the following text to English:'
    },
    {
      icon: <EditIcon />,
      label: 'Summarize',
      prompt: 'Provide a concise summary of the following text:'
    }
  ];
interface ProcessingOverlayProps {
  text: string;
  onAbort: () => void;
  onProcess: (prompt: string) => Promise<void>;
}

export const ProcessingOverlay: FC<ProcessingOverlayProps> = ({ text, onAbort, onProcess }) => {
  const [isCustomPrompt, setIsCustomPrompt] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [processedText, setProcessedText] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const toast = useToast();

  // Handle clicks outside the overlay
  useOutsideClick({
    ref: ref,
    handler: () => {
      if (!isLoading) {
        onAbort();
      }
    },
  });

  // Handle predefined prompt selection
  const handlePredefinedPrompt = async (promptTemplate: string) => {
    setIsLoading(true);
    setProcessedText('');
    
    try {
      const fullPrompt = `${promptTemplate}\n\n${text}`;
      await onProcess(fullPrompt);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to process text',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Handle custom prompt submission
  const handleCustomPrompt = async () => {
    if (!customPrompt.trim()) return;
    setIsLoading(true);
    setProcessedText('');
    
    try {
      const fullPrompt = `${customPrompt}\n\n${text}`;
      await onProcess(fullPrompt);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to process text',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };
  const handleClose = useCallback(async () => {
      try {
        await window.electronAPI.closeOverlay();
      } catch (error) {
        console.error("Error aborting:", error);
      }
    }, []);

  // Handle expand/collapse with window resize
  const handleExpand = async (expand: boolean) => {
    setIsExpanded(expand);
    try {
      await window.electronAPI.resizeOverlay({
        width: expand ? 600 : 400,
        height: expand ? 500 : 200
      });
    } catch (error) {
      console.error('Failed to resize window:', error);
    }
  };

  useEffect(() => {
    // Update processedText when text changes
    setProcessedText(text);
  }, [text]);

  return (
    <Box
      ref={ref}
      bg="white"
      boxShadow="lg"
      borderRadius="md"
      p={4}
      width={isExpanded ? "600px" : "400px"}
      maxHeight={isExpanded ? "500px" : "200px"}
      overflow="hidden"
    >
      <VStack spacing={4} align="stretch" h="100%">
        <HStack justifyContent="space-between" alignItems="center">
          <IconButton
            aria-label={isExpanded ? "Collapse" : "Expand"}
            icon={isExpanded ? <ChevronUpIcon /> : <ChevronDownIcon />}
            size="sm"
            variant="ghost"
            onClick={() => handleExpand(!isExpanded)}
          />
          <IconButton
            aria-label="Close"
            icon={<CloseIcon />}
            size="sm"
            onClick={handleClose}
            isDisabled={isLoading}
          />
        </HStack>

        <Box flex="1" overflowY="auto" px={2}>
          <VStack align="stretch" spacing={3}>
            <TextSection title="Original" content={text} onCopy={() => {}} />
            {processedText && processedText !== text && (
              <TextSection title="Processed" content={processedText} onCopy={() => {}} />
            )}
          </VStack>
        </Box>

        {isLoading ? (
          <Box textAlign="center" py={4}>
            <Spinner 
              thickness="4px"
              speed="0.65s"
              emptyColor="gray.200"
              color="blue.500"
              size="lg"
            />
            <Text mt={2} fontSize="sm" color="gray.500">
              Processing...
            </Text>
          </Box>
        ) : (
          <VStack spacing={2}>
            <HStack spacing={2} justify="center">
              {PREDEFINED_PROMPTS.map((item, index) => (
                <Tooltip key={index} label={item.label}>
                  <IconButton
                    aria-label={item.label}
                    icon={item.icon}
                    onClick={() => handlePredefinedPrompt(item.prompt)}
                    size="md"
                    colorScheme="blue"
                    variant="outline"
                  />
                </Tooltip>
              ))}
            </HStack>

            {isCustomPrompt ? (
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
            ) : (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setIsCustomPrompt(true)}
                width="full"
              >
                Custom Prompt
              </Button>
            )}
          </VStack>
        )}
      </VStack>
      <FlowList />
    </Box>
  );
};