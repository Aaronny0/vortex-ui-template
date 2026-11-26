import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { applyTheme, readTheme } from "@/lib/theme";
import { App } from "./App";
import "./styles/globals.css";

// Thème mémorisé appliqué avant le premier rendu.
applyTheme(readTheme());

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
