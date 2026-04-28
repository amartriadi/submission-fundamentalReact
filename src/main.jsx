import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import AuthContext from "./contexts/AuthContext";
import AuthProvider from "./contexts/AuthContext";
import ThemeProvider from "./contexts/ThemeContext";
import "./styles/style.css";
import LocaleProvider from "./contexts/LocaleContext";
ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <ThemeProvider>
      <LocaleProvider>
        <App />
      </LocaleProvider>
    </ThemeProvider>
  </AuthProvider>,
);
