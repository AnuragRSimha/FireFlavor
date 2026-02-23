import { createTheme } from "@mui/material/styles"

// Create a custom Material UI theme
export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      // deep clay / circle color
      main: "#A44522",
      light: "#C9693F",
      dark: "#7A3015",
    },

    secondary: {
      // contrasting cool teal, far from primary on the wheel
      main: "#006D68",
      light: "#33A39C",
      dark: "#00433F",
    },

    success: {
      // warm, herb-like green that still fits the food vibe
      main: "#2E7D32",
    },

    error: {
      // slightly warmer red to fit the flame theme
      main: "#ff0505",
    },

    info: {
      // neutral slate instead of blue, so it doesn’t clash with the warm logo
      main: "#546E7A",
    },

    background: {
      // soft warm gray to echo the off‑white inside the circle
      default: "#F9F4EF",
      paper: "#FFFFFF",
    },

    text: {
      // close to the logo’s black text
      primary: "#212121",
      secondary: "#5F5F5F",
    },
  },
  typography: {
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
    ].join(","),
    h1: {
      fontWeight: 600,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
  breakpoints: {
    values: {
      xs: 0, // Extra-small: phones in portrait
      sm: 600, // Small: phones in landscape, small tablets
      md: 900, // Medium: tablets in landscape
      lg: 1200, // Large: laptops/desktops
      xl: 1536, // Extra-large: large desktops
    },
  },
})

// For dark mode theme
export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      // same clay tones—work great on dark mode
      main: "#A44522",
      light: "#C9693F",
      dark: "#7A3015",
    },

    secondary: {
      // same teal—pops nicely against dark
      main: "#006D68",
      light: "#33A39C",
      dark: "#00433F",
    },

    success: {
      main: "#2E7D32",
    },

    error: {
      main: "#C62828",
    },

    info: {
      main: "#546E7A",
    },

    background: {
      // dark warm charcoal (inverted from light's soft gray)
      default: "#121212",
      paper: "#1E1E1E",
    },

    text: {
      // inverted for light text on dark
      primary: "#EDEDED",
      secondary: "#B0B0B0",
    },
  },
  typography: {
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
    ].join(","),
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
  breakpoints: {
    values: {
      xs: 0, // Extra-small: phones in portrait
      sm: 600, // Small: phones in landscape, small tablets
      md: 900, // Medium: tablets in landscape
      lg: 1200, // Large: laptops/desktops
      xl: 1536, // Extra-large: large desktops
    },
  },
})
