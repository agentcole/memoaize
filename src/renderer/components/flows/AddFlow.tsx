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
} from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { iconPalette } from "./icons";

const AddFlow: React.FC = () => {
  const { addFlow } = useFlows();
  const [promptTemplate, setPromptTemplate] = useState("");
  const [title, setTitle] = useState("");
  const [selectedIcon, setSelectedIcon] = useState(iconPalette[0].name);

  const handleAddFlow = useCallback(() => {
    if (promptTemplate.trim() && title.trim()) {
      addFlow({
        title: title.trim(),
        promptTemplate: promptTemplate.trim(),
        hasCustomInput: false,
        icon: selectedIcon,
        description: "DEMO FLOW",
        active: true,
      });
      setPromptTemplate("");
      setTitle("");
      setSelectedIcon(iconPalette[0].name);
    }
  }, [promptTemplate, title, selectedIcon, addFlow]);

  return (
    <VStack spacing={4} align="stretch" p={4}>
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
                borderColor={selectedIcon === icon.name ? "blue.500" : "gray.200"}
                borderRadius="md"
                onClick={() => setSelectedIcon(icon.name)}
              >
                <FontAwesomeIcon icon={icon.icon} size="lg" />
              </Button>
            </WrapItem>
          ))}
        </Wrap>
      </FormControl>

      <Button
        width="100%"
        onClick={handleAddFlow}
        isDisabled={!promptTemplate.trim() || !title.trim()}
        colorScheme="blue"
      >
        Add Flow
      </Button>
    </VStack>
  );
};

export default AddFlow;