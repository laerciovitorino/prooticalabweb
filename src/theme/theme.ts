import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#0079c8", dark: "#00569a", contrastText: "#fff" },
    secondary: { main: "#06305d", contrastText: "#fff" },
    background: { default: "#fff", paper: "#fff" },
    text: { primary: "#09254b", secondary: "#465e76" },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
    h1: { fontWeight: 800, lineHeight: 1.05 },
    h2: { fontWeight: 800, lineHeight: 1.12 },
    h3: { fontWeight: 700 },
    button: { fontWeight: 700, textTransform: "none" },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, padding: "11px 22px", minHeight: 44 } },
    },
    MuiCssBaseline: {
      styleOverrides: { "a:focus-visible, button:focus-visible": { outline: "3px solid #e69a00", outlineOffset: 4 } },
    },
  },
});

export default theme;
