import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { GimSt } from "./screens/GimSt/GimSt";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <GimSt />
  </StrictMode>,
);
