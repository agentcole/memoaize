import React, { FC, useEffect, useState } from "react";
import { Box, Text, Spinner, Icon } from "@chakra-ui/react";
import { CheckCircleIcon } from "@chakra-ui/icons";
import { sleep } from "../../../lib/utils/general";

const LoadingOverlay: FC = () => {
  const [isProcessing, setIsProcessing] = useState(true);


  useEffect(() => {
    // Listen for the "processing-changed" event from the main process
    window.electronAPI.loadingComplete(async () => {
      setIsProcessing(false);
      await sleep(1000);
      setIsProcessing(true);
    });

    // Clean up the listener when the component unmounts
    // return () => {
    //   ipcRenderer.removeAllListeners('processing-changed');
    // };
  }, []);

  // TODO: loading and check if processing
  // TODO: close if processing is finished

  return (
    <>

        <Box textAlign="center" py={0.5} hidden={!isProcessing}>
          <Spinner
            thickness="4px"
            speed="0.65s"
            emptyColor="transparent"
            color="purple.500"
            size="sm"
          />
        </Box>


        <Box px={0.5} mt={-0.5} hidden={isProcessing}>
          <Icon color={"purple.500"} fontSize={20}>
            <CheckCircleIcon />
          </Icon>
        </Box>

    </>
  );
};

export default LoadingOverlay;
