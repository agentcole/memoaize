// FlowList.tsx
import React, { useState, useCallback } from "react";
import { useFlows } from "../../contexts/FlowsContext";
import { DisplayMode, PromptTemplateInterface } from "../../../shared/interfaces/PromptTemplateInterface";
import {
  Box,
  Checkbox,
  Input,
  Button,
  VStack,
  HStack,
  Text,
  Textarea,
  CloseButton,
  Flex,
  Tooltip,
  Icon,
  FormControl,
  FormLabel,
  RadioGroup,
  Radio,
  Stack,
} from "@chakra-ui/react";
import { CheckIcon, ExternalLinkIcon } from "@chakra-ui/icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { iconPalette } from "./icons";

export const FlowList: React.FC = () => {
  const { flows } = useFlows();

  return (
    <Box>
      <Text textStyle="2xl">Flows</Text>
      <VStack spacing={4} align="stretch">
        {flows.map((flow) => (
          <Flow key={flow.id} flow={flow} />
        ))}
      </VStack>
    </Box>
  );
};

interface FlowProps {
  flow: PromptTemplateInterface;
}

const Flow: React.FC<FlowProps> = ({ flow }) => {
  const [isEditing, setIsEditing] = useState(false);
  const { updateFlow, deleteFlow } = useFlows();

  const handleUpdate = useCallback(
    (updates: Partial<PromptTemplateInterface>) => {
      updateFlow({ ...flow, ...updates });
    },
    [flow, updateFlow]
  );

  const handleDelete = useCallback(() => {
    deleteFlow(flow.id);
  }, [flow.id, deleteFlow]);

  const toggleEdit = () => setIsEditing(!isEditing);
  const icon =
    iconPalette.find((icon) => icon.name === flow.icon)?.icon ||
    iconPalette[0].icon;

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
              // onBlur={toggleEdit}
              autoFocus
            />
          ) : (
            <Text onClick={toggleEdit}>{flow.title}</Text>
          )}
          {isEditing && <CloseButton onClick={toggleEdit} />}
          <Button onClick={toggleEdit}>{isEditing ? "Save" : "Edit"}</Button>
          <Button onClick={handleDelete}>Delete</Button>
        </HStack>
        {isEditing && (
          <>
            <Textarea
              value={flow.promptTemplate}
              onChange={(e) => handleUpdate({ promptTemplate: e.target.value })}
              placeholder="Prompt template"
            />
            <Flex mt={2} gap={4}>
              <Tooltip label="Result will be automatically copied to clipboard">
                <Checkbox
                  isChecked={flow.autoPaste ?? true}
                  onChange={(e) => handleUpdate({ autoPaste: e.target.checked })}
                >
                  Auto-paste to clipboard
                </Checkbox>
              </Tooltip>
              
              <Tooltip label="Result will be streamed directly to the focused input field">
                <Checkbox
                  isChecked={flow.useStream ?? false}
                  onChange={(e) => handleUpdate({ useStream: e.target.checked })}
                >
                  Stream to active input
                </Checkbox>
              </Tooltip>
            </Flex>
            
            <FormControl mt={2}>
              <FormLabel>Display Mode</FormLabel>
              <RadioGroup 
                value={flow.displayMode || "icon"} 
                onChange={(value) => handleUpdate({ displayMode: value as DisplayMode })}
              >
                <Stack direction="row" spacing={5}>
                  <Radio value="icon">Icon Only</Radio>
                  <Radio value="text">Text Only</Radio>
                  <Radio value="both">Icon & Text</Radio>
                </Stack>
              </RadioGroup>
            </FormControl>
          </>
        )}
      </VStack>
    </Box>
  );
};

export default FlowList;
