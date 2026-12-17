import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { UseDataProvider } from "./Context/UseDataProvide";
import "@fontsource-variable/inter";
import "./index.css";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <BrowserRouter>
    <UseDataProvider>
      <App />
    </UseDataProvider>
  </BrowserRouter>,
  // </StrictMode>,
);
