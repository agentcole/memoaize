import React, { useState, useEffect } from "react";
import {
  Button,
  Input,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  useDisclosure,
  Box,
} from "@chakra-ui/react";

interface SetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (apiKey: string) => void;
}

const SetupModal: React.FC<SetupModalProps> = ({ isOpen, onClose, onSave }) => {
  const [apiKey, setApiKey] = useState<string>("");

  useEffect(() => {
    window.electronAPI.getSettings("OPENAI_API_KEY").then((val) => {
      if (val) {
        setApiKey(val);
      }
    });
  }, []);

  const handleSave = () => {
    window.electronAPI
      .saveSettings({ key: "OPENAI_API_KEY", value: apiKey })
      .then(() => {
        onSave(apiKey);
        setApiKey(""); // Reset input after saving
        onClose();
      });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="full">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Enter API Keys</ModalHeader>
        <ModalBody>
          <Box mt={4}>
            <Input 
              type="password"
              placeholder="Enter your OpenAI API key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              size="lg"
            />
          </Box>
          <Box mt={4}>
            <Input
              placeholder="Enter docker url + port"
              value=""
              onChange={(e) => alert("TODO: implement docker support")}
              size="lg"
            />
          </Box>
        </ModalBody>
        <ModalFooter>
          <Button colorScheme="blue" mr={3} onClick={handleSave}>
            Save
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default SetupModal;
