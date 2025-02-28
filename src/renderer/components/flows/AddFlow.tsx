// AddFlow.tsx
import React, { useState, useCallback } from "react";
import { useFlows } from "../../contexts/FlowsContext";
import {
  Input,
  Button,
  Textarea,
  VStack,
  Wrap,
  WrapItem,
  FormControl,
  FormLabel,
  CloseButton,
  HStack,
  Flex,
  Checkbox,
  FormHelperText,
  RadioGroup,
  Radio,
  Stack,
} from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { iconPalette } from "./icons";
import { DisplayMode } from "../../../shared/interfaces/PromptTemplateInterface";

import { useNavigate } from "react-router-dom/dist";

const AddFlow: React.FC = () => {
  const navigate = useNavigate();

  const { addFlow } = useFlows();
  const [promptTemplate, setPromptTemplate] = useState("");
  const [title, setTitle] = useState("");
  const [selectedIcon, setSelectedIcon] = useState(iconPalette[0].name);
  const [autoPaste, setAutoPaste] = useState(true);
  const [useStream, setUseStream] = useState(false);
  const [displayMode, setDisplayMode] = useState<DisplayMode>("icon");

  const handleAddFlow = useCallback(() => {
    if (promptTemplate.trim() && title.trim()) {
      addFlow({
        title: title.trim(),
        promptTemplate: promptTemplate.trim(),
        hasCustomInput: false,
        icon: selectedIcon,
        description: "DEMO FLOW",
        active: true,
        autoPaste: autoPaste,
        useStream: useStream,
        displayMode: displayMode,
      });
      setPromptTemplate("");
      setTitle("");
      setSelectedIcon(iconPalette[0].name);
      setAutoPaste(true);
      setUseStream(false);
      setDisplayMode("icon");
    }
  }, [promptTemplate, title, selectedIcon, autoPaste, useStream, displayMode, addFlow]);

  return (
    <VStack spacing={4} align="stretch" p={4}>
      <Flex justify={"space-between"}>
        <b>Add flow</b>
        <CloseButton onClick={() => navigate("/")} />
      </Flex>
      <FormControl>
        <FormLabel>Title</FormLabel>
        <Input
          placeholder="Enter flow title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </FormControl>

      <FormControl>
        <FormLabel>Prompt Template</FormLabel>
        <Textarea
          placeholder="Enter your prompt template"
          value={promptTemplate}
          onChange={(e) => setPromptTemplate(e.target.value)}
          minH="150px"
        />
      </FormControl>

      <FormControl>
        <FormLabel>Select Icon</FormLabel>
        <Wrap spacing={2}>
          {iconPalette.map((icon) => (
            <WrapItem key={icon.name}>
              <Button
                w="10"
                h="10"
                p={2}
                variant="outline"
                textAlign="center"
                cursor="pointer"
                borderWidth={selectedIcon === icon.name ? "2px" : "1px"}
                borderColor={
                  selectedIcon === icon.name ? "blue.500" : "gray.200"
                }
                borderRadius="md"
                onClick={() => setSelectedIcon(icon.name)}
              >
                <FontAwesomeIcon icon={icon.icon} size="lg" />
              </Button>
            </WrapItem>
          ))}
        </Wrap>
      </FormControl>

      <FormControl mt={3}>
        <Checkbox 
          isChecked={autoPaste} 
          onChange={(e) => setAutoPaste(e.target.checked)}
        >
          Auto-paste to clipboard
        </Checkbox>
        <FormHelperText>Result will be automatically copied to clipboard</FormHelperText>
      </FormControl>

      <FormControl mt={1}>
        <Checkbox 
          isChecked={useStream} 
          onChange={(e) => setUseStream(e.target.checked)}
        >
          Stream to active input
        </Checkbox>
        <FormHelperText>Result will be streamed directly to the focused input field</FormHelperText>
      </FormControl>

      <FormControl mt={3}>
        <FormLabel>Display Mode</FormLabel>
        <RadioGroup value={displayMode} onChange={(value) => setDisplayMode(value as DisplayMode)}>
          <Stack direction="row" spacing={5}>
            <Radio value="icon">Icon Only</Radio>
            <Radio value="text">Text Only</Radio>
            <Radio value="both">Icon & Text</Radio>
          </Stack>
        </RadioGroup>
        <FormHelperText>Choose how this flow appears in the overlay</FormHelperText>
      </FormControl>

      <Button
        width="100%"
        onClick={handleAddFlow}
        isDisabled={!promptTemplate.trim() || !title.trim()}
        colorScheme="blue"
        mt={3}
      >
        Add Flow
      </Button>
    </VStack>
  );
};

export default AddFlow;
