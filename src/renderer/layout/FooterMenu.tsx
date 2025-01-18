import React from "react";
import { Box, IconButton, HStack } from "@chakra-ui/react";

import { InfoOutlineIcon } from "@chakra-ui/icons";

interface FooterMenuProps {
  onHistoryOpen: any;
}

const FooterMenu: React.FC<FooterMenuProps> = ({ onHistoryOpen }) => {
  return (
    <HStack px={4}>
      <Box>
        <IconButton
          icon={<InfoOutlineIcon />}
          aria-label="History"
          onClick={onHistoryOpen}
        />
      </Box>
    </HStack>
  );
};

export default FooterMenu;
