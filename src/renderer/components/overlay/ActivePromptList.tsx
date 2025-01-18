// ActivePromptList.tsx
import React from "react";
import { IconButton, HStack, Tooltip } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { iconPalette } from "../flows/icons";
import { PromptTemplateInterface } from "../../../shared/interfaces/PromptTemplateInterface";

interface ActivePromptListProps {
  flows: PromptTemplateInterface[];
  onFlowClick: (flow: PromptTemplateInterface) => void;
}

export const ActivePromptList: React.FC<ActivePromptListProps> = ({ flows, onFlowClick }) => {
  const getIcon = (iconName: string) => {
    const iconObj = iconPalette.find(icon => icon.name === iconName);
    return iconObj ? <FontAwesomeIcon icon={iconObj.icon} /> : null;
  };

  return (
    <HStack spacing={2}>
      {flows.map((flow) => (
        <Tooltip key={flow.id} label={flow.title}>
          <IconButton
            aria-label={flow.title}
            icon={getIcon(flow.icon)}
            onClick={() => onFlowClick(flow)}
            colorScheme="gray"
            size="sm"
            borderRadius="full"
            boxShadow="sm"
          />
        </Tooltip>
      ))}
    </HStack>
  );
};