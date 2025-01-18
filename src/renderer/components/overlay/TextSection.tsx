// TextSection.tsx
import React from 'react';
import { Box, Text, HStack, IconButton } from '@chakra-ui/react';
import { CopyIcon } from '@chakra-ui/icons';

interface TextSectionProps {
  title: string;
  content: string;
  onCopy: (content: string) => void;
}

 const TextSection: React.FC<TextSectionProps> = ({ title, content, onCopy }) => (
  <Box>
    <HStack justify="space-between" mb={1}>
      <Text fontSize="sm" color="gray.500">{title}</Text>
      <IconButton
        aria-label={`Copy ${title.toLowerCase()}`}
        icon={<CopyIcon />}
        size="xs"
        variant="ghost"
        onClick={() => onCopy(content)}
      />
    </HStack>
    <Box
      fontSize="sm"
      whiteSpace="pre-wrap"
      overflowY="auto"
      maxH="150px"
      borderRadius="md"
      border="1px"
      borderColor="gray.200"
      p={2}
    >
      <Text>{content}</Text>
    </Box>
  </Box>
);

export default TextSection;