// ActivePromptList.tsx
import React from "react";
import { IconButton, Button, HStack, Tooltip, Box, Text } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { iconPalette } from "../flows/icons";
import { DisplayMode, PromptTemplateInterface } from "../../../shared/interfaces/PromptTemplateInterface";

interface ActivePromptListProps {
  flows: PromptTemplateInterface[];
  onFlowClick: (flow: PromptTemplateInterface) => void;
}

export const ActivePromptList: React.FC<ActivePromptListProps> = ({ flows, onFlowClick }) => {
  const getIcon = (iconName: string) => {
    const iconObj = iconPalette.find(icon => icon.name === iconName);
    return iconObj ? <FontAwesomeIcon icon={iconObj.icon} /> : null;
  };

  const renderFlowButton = (flow: PromptTemplateInterface) => {
    const displayMode = flow.displayMode || "icon"; // Default to "icon" if not specified
    const icon = getIcon(flow.icon);

    switch (displayMode) {
      case "icon":
        return (
          <Tooltip key={flow.id} label={flow.title}>
            <IconButton
              aria-label={flow.title}
              icon={icon}
              onClick={() => onFlowClick(flow)}
              colorScheme="gray"
              size="sm"
              borderRadius="full"
              boxShadow="sm"
              minW="36px"
              h="36px"
            />
          </Tooltip>
        );
      
      case "text":
        return (
          <Button
            onClick={() => onFlowClick(flow)}
            colorScheme="gray"
            size="sm"
            borderRadius="md"
            boxShadow="sm"
            minW="auto"
            h="36px"
            px={3}
            fontWeight="medium"
            fontSize="sm"
            lineHeight="1"
            isTruncated
            maxW="120px"
            title={flow.title}
          >
            {flow.title}
          </Button>
        );
      
      case "both":
        return (
          <Button
            onClick={() => onFlowClick(flow)}
            colorScheme="gray"
            size="sm"
            borderRadius="md"
            boxShadow="sm"
            leftIcon={icon || undefined}
            minW="auto"
            h="36px"
            px={3}
            fontWeight="medium"
            fontSize="sm"
            lineHeight="1"
            isTruncated
            maxW="150px"
            title={flow.title}
          >
            {flow.title}
          </Button>
        );
      
      default:
        return null;
    }
  };

  return (
    <HStack spacing={2} flexWrap="wrap" alignItems="center" h="36px">
      {flows.map((flow) => (
        <Box key={flow.id} h="36px" display="flex" alignItems="center">
          {renderFlowButton(flow)}
        </Box>
      ))}
    </HStack>
  );
};