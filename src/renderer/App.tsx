import React, { useEffect, useState } from "react";
import { useDisclosure } from "@chakra-ui/react";

const electron_window = (window as any).electronAPI;

import TopMenu from "./layout/TopMenu";
import FooterMenu from "./layout/FooterMenu";
import AddFlow from "./components/flows/AddFlow";
import FlowList from "./components/flows/FlowList";
import { useNavigate } from "react-router-dom";
import { STORAGE_OPENAI_API_KEY, STORAGE_SETUP_COMPLETED } from "../shared/config";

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
      window.electronAPI.getSettings(STORAGE_SETUP_COMPLETED).then((setupCompleted) => {
        if (!setupCompleted) {
          navigate("/setup")
        } else {
          setSetupCompleted(true);
        }
      });
    };

    checkSetup();
  }, [onSetupOpen]);

  return (
    <div>
      <TopMenu />
      <FlowList />
      {/* <FooterMenu onHistoryOpen={() => alert("implement history")} /> */}
    </div>
  );
};
