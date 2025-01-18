// FlowList.tsx
import React, {  } from "react";
import { useFlows } from "../../contexts/FlowsContext";
import {
  HStack,
  IconButton,
} from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { iconPalette } from "./icons";

export const FlowIconList: React.FC = () => {
  const { flows } = useFlows();
  const iconFlow = flows.map((flow) => {
    return iconPalette.find((icon) => icon.name === flow.icon);
  });

  return (
    // <HStack spacing={4} align="stretch">
      <>
      {flows.map((flow, idx) => (
        <IconButton
          key={flow.id}
          aria-label="Settings"
          icon={<FontAwesomeIcon icon={iconFlow[idx].icon} />}
          colorScheme="gray"
          size="sm"
          borderRadius="full"
          boxShadow="sm"
          flexShrink={0}
        />
      ))}
      </>
    // </HStack>
  );
};

export default FlowIconList;
