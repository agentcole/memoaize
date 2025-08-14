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
  IconButton,
  Center,
  MenuButton,
  MenuList,
  MenuItem,
  MenuItemOption,
  MenuGroup,
  Menu,
  MenuOptionGroup,
  MenuDivider,
  HStack,
} from "@chakra-ui/react";

import { ChevronDownIcon, SettingsIcon } from "@chakra-ui/icons";
import { NavLink, useNavigate } from "react-router-dom";

const TopMenu: React.FC = () => {
  const navigate = useNavigate();

  return (
    <HStack p={4} justifyContent={"space-between"}>
      <Box>
        <Button>
          <NavLink to="/addFlow">Create prompt template</NavLink>
        </Button>
      </Box>
      <Box>
        <IconButton
          icon={<SettingsIcon />}
          aria-label="Settings"
          onClick={() => navigate("settings")}
        />
      </Box>
    </HStack>
  );
};

export default TopMenu;
