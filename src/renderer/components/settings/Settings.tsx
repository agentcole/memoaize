import React, { useState, useEffect } from "react";
import {
  Button,
  Input,
  useDisclosure,
  Box,
  Checkbox,
  HStack, // Add this import
} from "@chakra-ui/react";
import {
    OLLAMA_HOST,
  STORAGE_OLLAMA_HOST,
  STORAGE_OPENAI_API_ENABLED,
  STORAGE_OPENAI_API_KEY,
} from "../../../shared/config";

import { NavLink, useNavigate } from "react-router-dom";

const Settings: React.FC = () => {
  const [apiKey, setApiKey] = useState<string>("");
  const [enableOpenAI, setEnableOpenAI] = useState<boolean>(true); // Add state for enabling storage
  const [ollamaAddress, setOllamaAddress] = useState<string>(""); // Add state for address
  const [autopaste, setAutopaste] = useState<boolean>(false); // Add state for enabling storage

  const navigate = useNavigate();

  useEffect(() => {
    window.electronAPI.getSettings(STORAGE_OPENAI_API_KEY).then((val) => {
      if (val) {
        setApiKey(val);
      }
    });

    window.electronAPI.getSettings(STORAGE_OPENAI_API_ENABLED).then((val) => {
      if (val !== undefined) {
        setEnableOpenAI(val);
      }
    });

    window.electronAPI.getSettings(STORAGE_OLLAMA_HOST).then((val) => {
      if (val) {
        setOllamaAddress(val);
      }
    });
  }, []);

  const handleSave = () => {
    window.electronAPI
      .saveSettings({ key: STORAGE_OPENAI_API_KEY, value: apiKey })
      .then(() => {
        window.electronAPI.saveSettings({
          key: STORAGE_OPENAI_API_ENABLED,
          value: enableOpenAI,
        });
        window.electronAPI.saveSettings({
          key: OLLAMA_HOST,
          value: ollamaAddress,
        });

        // Back
        navigate("/");
        
      });
  };

  return (
    <Box p={4}>
      <Box >
        <Input
          type="password"
          placeholder="Enter your OpenAI API key"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          size="lg"
        />
      </Box>
      <Box mt={4}>
        <Checkbox
          isChecked={enableOpenAI}
          onChange={(e) => setEnableOpenAI(e.target.checked)}
        >
          Enable OpenAI
        </Checkbox>
      </Box>
      <Box mt={4}>
        <Checkbox
          isChecked={autopaste}
          onChange={(e) => setAutopaste(e.target.checked)}
        >
          Enable auto paste
        </Checkbox>
      </Box>
      <Box mt={4}>
        <Input
          placeholder="Enter ollama port + address"
          value={ollamaAddress}
          onChange={(e) => setOllamaAddress(e.target.value)}
          size="lg"
        />
      </Box>

      <Button colorScheme="blue" mt={4} mr={3} onClick={handleSave}>
        Save
      </Button>
    </Box>
  );
};

export default Settings;
