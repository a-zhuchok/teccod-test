import { createRoot } from "react-dom/client";
import App from "./App";
import "./style.css";

const rootElement = document.getElementById("app");

if (!rootElement) {
  throw new Error("Root container not found");
}

createRoot(rootElement).render(<App />);
