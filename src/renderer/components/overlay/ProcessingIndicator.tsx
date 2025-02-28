//ProcessingIndicator.tsx
import React from 'react';
import { Box, Spinner, Icon } from '@chakra-ui/react';
import { CheckIcon } from '@chakra-ui/icons';
import { useOverlay } from '../../contexts/OverlayContext';
import { motion, AnimatePresence } from 'framer-motion';

export const ProcessingIndicator: React.FC = () => {
  const { isProcessing, processingPosition, isSuccess } = useOverlay();

  if (!processingPosition) return null;

  return (
    <AnimatePresence>
      {(isProcessing || isSuccess) && (
        <Box
          as={motion.div}
          position="fixed"
          left={processingPosition.x - 18}
          top={processingPosition.y - 18}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
        //   transition={{ duration: 0.2 }}
        >
          <Box
            width="36px"
            height="36px"
            borderRadius="full"
            bg="white"
            boxShadow="lg"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            {isProcessing ? (
              <Spinner size="sm" color="blue.500" />
            ) : (
              <Icon
                as={CheckIcon}
                color="green.500"
                w={4}
                h={4}
                // initial={{ scale: 0 }}
                // animate={{ scale: 1 }}
                // transition={{ duration: 0.2 }}
              />
            )}
          </Box>
        </Box>
      )}
    </AnimatePresence>
  );
};