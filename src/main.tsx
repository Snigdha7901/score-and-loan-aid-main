/**
 * main.tsx — Application entry point.
 *
 * Mounts the root React component into the DOM.
 *
 * Dependencies:
 *   - src/App.tsx          → Root component with providers and routing
 *   - src/index.css        → Global styles, design tokens, and utility classes
 */
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
