import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import TrustProvider from "./context/trust";

ReactDOM.createRoot(document.getElementById("root")).render(
  <TrustProvider>
    <App />
  </TrustProvider>
);
