"use client";

import { ThemeProvider, createTheme } from "@mui/material/styles";
import { ptBR } from "@mui/material/locale";

const theme = createTheme(
  {
    typography: {
      fontFamily: "'Lato', Arial, sans-serif",
    },
    palette: {
      primary: { main: "#1976d2" },
      secondary: { main: "#9c27b0" },
    },
  },
  ptBR
);

export default function MuiThemeWrapper({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
