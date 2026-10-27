import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { AppStoreProvider } from "./context/AppStore";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppStoreProvider>
          <App />
          <Toaster
            position="bottom-center"
            containerStyle={{ bottom: 104 }} // sits above the mobile tab bar
            toastOptions={{
              style: {
                background: "var(--color-surface-2)",
                color: "#fff",
                border: "1px solid var(--color-line)",
                borderRadius: "var(--radius-2xl)",
              },
            }}
          />
          </AppStoreProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
