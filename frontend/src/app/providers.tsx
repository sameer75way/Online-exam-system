import { ReactNode } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import { ThemeProvider } from "@mui/material";
import { theme } from "../theme/theme";
import { Toaster } from "react-hot-toast";

interface Props {
  children: ReactNode;
}

export default function AppProviders({ children }: Props) {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: "10px",
              fontFamily: "inherit",
              fontSize: "0.9rem",
            },
            success: {
              style: { background: "#22c55e", color: "#fff" },
              iconTheme: { primary: "#fff", secondary: "#22c55e" },
            },
            error: {
              style: { background: "#ef4444", color: "#fff" },
              iconTheme: { primary: "#fff", secondary: "#ef4444" },
            },
          }}
        />
      </ThemeProvider>
    </Provider>
  );
}