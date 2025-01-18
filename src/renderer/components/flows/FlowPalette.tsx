import React, { useState, useCallback } from "react";
import { Box, Input, VStack, HStack, IconButton, Grid, GridItem, Text } from "@chakra-ui/react";
import { AddIcon } from "@chakra-ui/icons";
import { useFlows } from "../../contexts/FlowsContext";
import { PromptTemplateInterface } from "../../../shared/interfaces/PromptTemplateInterface";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { iconPalette } from "./icons";
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";

interface FlowPaletteProps {
  paletteId: number;
}

const FlowPalette: React.FC<FlowPaletteProps> = ({ paletteId }) => {
  const { flows, addFlow } = useFlows();
  const [selectedFlow, setSelectedFlow] = useState<PromptTemplateInterface | null>(null);
  const [selectedIcon, setSelectedIcon] = useState<IconDefinition | null>(null);
  const [paletteFlows, setPaletteFlows] = useState<PromptTemplateInterface[]>([]);

  const handleAddFlow = useCallback(() => {
    if (selectedFlow && selectedIcon) {
      const newFlow = { ...selectedFlow, icon: selectedIcon.iconName };
      addFlow(newFlow);
      setPaletteFlows([...paletteFlows, newFlow]);
      mockSaveFlowToPalette(paletteId, newFlow);
      setSelectedFlow(null);
      setSelectedIcon(null);
    }
  }, [selectedFlow, selectedIcon, addFlow, paletteFlows, paletteId]);

  return (
    <VStack spacing={4}>
      <HStack>
        <Input
          placeholder="Select flow"
          value={selectedFlow ? selectedFlow.title : ""}
          onChange={(e) => {
            const flow = flows.find(f => f.title === e.target.value);
            setSelectedFlow(flow || null);
          }}
          list="flow-options"
        />
        <datalist id="flow-options">
          {flows.map((flow) => (
            <option key={flow.id} value={flow.title} />
          ))}
        </datalist>
        <IconButton
          aria-label="Add flow"
          icon={<AddIcon />}
          onClick={handleAddFlow}
          isDisabled={!selectedFlow || !selectedIcon}
        />
      </HStack>
      <Grid templateColumns="repeat(4, 1fr)" gap={6}>
        {iconPalette.map((icon) => (
          <GridItem
            key={icon.name}
            w="100%"
            h="10"
            p={2}
            textAlign="center"
            cursor="pointer"
            borderWidth={selectedIcon === icon.icon ? "2px" : "1px"}
            borderColor={selectedIcon === icon.icon ? "blue.500" : "gray.200"}
            borderRadius="md"
            onClick={() => setSelectedIcon(icon.icon)}
          >
            <VStack>
              <FontAwesomeIcon icon={icon.icon} size="lg" />
            </VStack>
          </GridItem>
        ))}
      </Grid>
      <HStack wrap="wrap">
        {paletteFlows.map((flow) => (
          <Box
            key={flow.id}
            p={4}
            borderWidth="1px"
            borderRadius="lg"
            onClick={() => console.log(flow)}
            cursor="pointer"
          >
            {flow.icon ? (
              <FontAwesomeIcon icon={iconPalette.find(icon => icon.icon.iconName === flow.icon)?.icon || iconPalette[0].icon} />
            ) : (
              <Text>{flow.title}</Text>
            )}
          </Box>
        ))}
      </HStack>
    </VStack>
  );
};

const mockSaveFlowToPalette = (paletteId: number, flow: PromptTemplateInterface) => {
  console.log(`Saving flow with ID ${flow.id} to palette ${paletteId}`);
  // Mock API call
};

export default FlowPalette;