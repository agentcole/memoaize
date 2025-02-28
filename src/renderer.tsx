import React from "react";
import { createRoot } from "react-dom/client";
import { ChakraProvider } from "@chakra-ui/react";
import { createHashRouter, RouterProvider } from "react-router-dom";

const electron_window = (window as any).electronAPI;
import "./index.css";
import { App } from "./renderer/App";

import FlowsProvider from "./renderer/contexts/FlowsContext";
import OverlayHandler from "./renderer/components/OverlayHandler";
import AddFlow from "./renderer/components/flows/AddFlow";
import LoadingOverlay from "./renderer/components/loading/LoadingOverlay";
import Settings from "./renderer/components/settings/Settings";
import Setup from "./renderer/components/settings/Setup";

const router = createHashRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/setup",
    element: <Setup />,
  },
  {
    path: "/settings",
    element: <Settings />,
  },
  {
    path: "/addFlow",
    element: <AddFlow />,
  },
  {
    path: "/overlay",
    element: <OverlayHandler />,
  },
  {
    path: "/loading",
    element: <LoadingOverlay />,
  },
]);

const container = document.getElementById("root");
const root = createRoot(container!);

root.render(
  <ChakraProvider>
    <FlowsProvider>
      <RouterProvider router={router} />
    </FlowsProvider>
  </ChakraProvider>
);
