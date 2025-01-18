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
import { NavLink } from "react-router-dom";

interface TopMenuProps {
  onSetupOpen: any;
}

const TopMenu: React.FC<TopMenuProps> = ({ onSetupOpen }) => {
  return (
    <HStack p={4} justifyContent={"space-between"}>
      <Menu>
        <MenuButton as={Button} rightIcon={<ChevronDownIcon />}>
          Actions
        </MenuButton>
        <MenuList>
          <NavLink to="/addFlow">Create prompt template</NavLink>
          <MenuItem>Create new flow</MenuItem>
          <MenuItem>Favorites</MenuItem>
          <MenuItem>History</MenuItem>
        </MenuList>
      </Menu>
      <Box>
        <IconButton
          icon={<SettingsIcon />}
          aria-label="Settings"
          onClick={onSetupOpen}
        />
      </Box>
    </HStack>
  );
};

export default TopMenu;
