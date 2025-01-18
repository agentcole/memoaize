// FlowList.tsx
import React, { useState, useCallback } from "react";
import { useFlows } from "../../contexts/FlowsContext";
import { PromptTemplateInterface } from "../../../shared/interfaces/PromptTemplateInterface";
import { Box, Checkbox, Input, Button, VStack, HStack, Text, Textarea } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { iconPalette } from "./icons";

export const FlowList: React.FC = () => {
  const { flows } = useFlows();
  
  return (
    <VStack spacing={4} align="stretch">
      {flows.map((flow) => (
        <Flow key={flow.id} flow={flow} />
      ))}
    </VStack>
  );
};

interface FlowProps {
  flow: PromptTemplateInterface;
}

const Flow: React.FC<FlowProps> = ({ flow }) => {
  const [isEditing, setIsEditing] = useState(false);
  const { updateFlow, deleteFlow } = useFlows();

  const handleUpdate = useCallback((updates: Partial<PromptTemplateInterface>) => {
    updateFlow({ ...flow, ...updates });
  }, [flow, updateFlow]);

  const handleDelete = useCallback(() => {
    deleteFlow(flow.id);
  }, [flow.id, deleteFlow]);

  const toggleEdit = () => setIsEditing(!isEditing);
  const icon = iconPalette.find(icon => icon.name === flow.icon)?.icon || iconPalette[0].icon;

  return (
    <Box borderWidth="1px" borderRadius="lg" p={4}>
      <VStack spacing={4} align="stretch">
        <HStack spacing={4}>
          <Checkbox
            isChecked={flow.active}
            onChange={(e) => handleUpdate({ active: e.target.checked })}
          />
          <FontAwesomeIcon icon={icon} />
          {isEditing ? (
            <Input
              value={flow.title}
              onChange={(e) => handleUpdate({ title: e.target.value })}
              onBlur={toggleEdit}
              autoFocus
            />
          ) : (
            <Text onClick={toggleEdit}>{flow.title}</Text>
          )}
          <Button onClick={toggleEdit}>{isEditing ? "Save" : "Edit"}</Button>
          <Button onClick={handleDelete}>Delete</Button>
        </HStack>
        {isEditing && (
          <Textarea
            value={flow.promptTemplate}
            onChange={(e) => handleUpdate({ promptTemplate: e.target.value })}
            placeholder="Prompt template"
          />
        )}
      </VStack>
    </Box>
  );
};

export default FlowList;