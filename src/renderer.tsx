import React, {  } from "react";
import { createRoot } from "react-dom/client";
import { ChakraProvider } from "@chakra-ui/react";
import { createHashRouter, RouterProvider } from "react-router-dom";

const electron_window = (window as any).electronAPI;
import "./index.css";
import { App } from "./renderer/App";

import FlowsProvider from "./renderer/contexts/FlowsContext";
import OverlayHandler from "./renderer/components/OverlayHandler";
import AddFlow from "./renderer/components/flows/AddFlow";

const router = createHashRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/search",
    element: <App />,
  },
  {
    path: "/addFlow",
    element: <AddFlow />,
  },
  {
    path: '/overlay',
    element: <OverlayHandler />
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
