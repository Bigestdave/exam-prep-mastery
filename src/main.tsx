import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./vendor/reference.css";
import "./study-ui.css";
import "./vendor/toast.css";
import "./vendor/toast.js";

createRoot(document.getElementById("root")!).render(<App />);
