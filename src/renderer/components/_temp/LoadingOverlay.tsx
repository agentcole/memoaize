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

interface LoadingOverlayProps {
  text: string;
  onAbort: () => void;
  onProcess: (prompt: string) => Promise<void>;
}

const PREDEFINED_PROMPTS = [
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



const LoadingOverlay: FC<LoadingOverlayProps> = ({ text, onAbort, onProcess }) => {
  const [isCustomPrompt, setIsCustomPrompt] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [processedText, setProcessedText] = useState('');
  const [isMouseOver, setIsMouseOver] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const toast = useToast();

  // Reset auto-close timer when needed
  const resetTimeout = useCallback(() => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      setTimeoutId(null);
    }

    // Only set a new timeout if we're not processing and mouse isn't over
    if (!isLoading && !isMouseOver && !processedText) {
      const id = setTimeout(onAbort, 3000);
      setTimeoutId(id);
    }
  }, [timeoutId, onAbort, isLoading, isMouseOver, processedText]);

  // Handle mouse enter/leave
  const handleMouseEnter = () => {
    setIsMouseOver(true);
    if (timeoutId) {
      clearTimeout(timeoutId);
      setTimeoutId(null);
    }
  };

  const handleMouseLeave = () => {
    setIsMouseOver(false);
    // Only restart timeout if we're in initial state
    if (!isLoading && !processedText) {
      resetTimeout();
    }
  };

  // Initialize timeout on mount
  useEffect(() => {
    if (!processedText) {
      resetTimeout();
    }
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [resetTimeout, processedText]);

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
    if (timeoutId) {
      clearTimeout(timeoutId);
      setTimeoutId(null);
    }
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
    if (timeoutId) {
      clearTimeout(timeoutId);
      setTimeoutId(null);
    }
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

  // Handle copy to clipboard
  const handleCopy = async (textToCopy?: string) => {
    try {
      await navigator.clipboard.writeText(textToCopy || processedText || text);
      toast({
        title: 'Copied',
        description: 'Text copied to clipboard',
        status: 'success',
        duration: 2000,
      });
      await  new Promise(resolve => setTimeout(resolve, 1 * 1000));
      await window.electronAPI.closeOverlay()
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to copy text',
        status: 'error',
        duration: 3000,
      });
    }
  };

    // Handle expand/collapse with window resize
    const handleExpand = async (expand: boolean) => {
        setIsExpanded(expand);
        try {
          // Calculate height based on content
          const baseHeight = 200; // Base height for controls
          const textHeight = expand ? 400 : 200; // More height when expanded
          
          await window.electronAPI.resizeOverlay({
            width: expand ? 600 : 400,
            height: Math.min(baseHeight + textHeight, 600) // Cap maximum height
          });
        } catch (error) {
          console.error('Failed to resize window:', error);
        }
      };
    

  useEffect(() => {
    // Update processedText when text changes
    setProcessedText(text);
  }, [text]);

  const TextSection = ({ title, content, showCopy = true }: { title: string; content: string; showCopy?: boolean }) => (
    <Box>
      <HStack justify="space-between" mb={1}>
        <Text fontSize="sm" color="gray.500">{title}</Text>
        {showCopy && (
          <IconButton
            aria-label={`Copy ${title.toLowerCase()}`}
            icon={<CopyIcon />}
            size="xs"
            variant="ghost"
            onClick={() => handleCopy(content)}
          />
        )}
      </HStack>
      <Collapse in={isExpanded} startingHeight={50}>
        <Text
          fontSize="sm"
          whiteSpace="pre-wrap"
          overflowY="auto"
          maxH={isExpanded ? "300px" : undefined}
        >
          {content}
        </Text>
      </Collapse>
    </Box>
  );

  return (
    <Box
      ref={ref}
      position="fixed"
      bg="white"
      boxShadow="lg"
      borderRadius="md"
      p={4}
      width="100%"
      height="100%"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <VStack spacing={4} align="stretch">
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
            onClick={onAbort}
            isDisabled={isLoading}
          />
        </HStack>

        <VStack align="stretch" spacing={3}>
          <TextSection title="Original" content={text} />
          {processedText && processedText !== text && (
            <TextSection title="Processed" content={processedText} />
          )}
        </VStack>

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
          <>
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
          </>
        )}
      </VStack>
    </Box>
  );
};

export default LoadingOverlay;