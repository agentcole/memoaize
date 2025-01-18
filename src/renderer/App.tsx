import React, { useEffect, useState } from "react";
import { useDisclosure } from "@chakra-ui/react";

const electron_window = (window as any).electronAPI;

import SetupModal from "./components/settings/SetupModal";
import TopMenu from "./layout/TopMenu";
import FooterMenu from "./layout/FooterMenu";
import AddFlow from "./components/flows/AddFlow";
import FlowList from "./components/flows/FlowList";
import { useNavigate } from "react-router-dom";

export const App = () => {

  let navigate = useNavigate();
  
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [droppedFiles, setDroppedFiles] = useState<any[]>([]);
  const [setupCompleted, setSetupCompleted] = useState<boolean>(false);
  const {
    isOpen: isSetupOpen,
    onOpen: onSetupOpen,
    onClose: onSetupClose,
  } = useDisclosure();

  useEffect(() => {
    // navigate("addFlow")
    const checkSetup = () => {
      window.electronAPI.getSettings("OPENAI_API_KEY").then((apiKey) => {
        if (!apiKey) {
          onSetupOpen();
        } else {
          setSetupCompleted(true);
        }
      });
    };

    checkSetup();
  }, [onSetupOpen]);

  const handleSaveApiKey = (apiKey: string) => {
    setSetupCompleted(true);
  };
  return (
    <div>
      <SetupModal
        isOpen={isSetupOpen}
        onClose={onSetupClose}
        onSave={handleSaveApiKey}
      />
      <TopMenu onSetupOpen={onSetupOpen} />
      <FooterMenu onHistoryOpen={() => alert("implement history")} />
      <AddFlow />
      <FlowList />
    </div>
  );
};
