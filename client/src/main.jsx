import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Report from "./Report.jsx";

const id = window.location.pathname.match(/^\/r\/([\w-]+)$/)?.[1];

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    {id ? <Report id={id} /> : <App />}
  </StrictMode>,
);
