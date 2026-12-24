import { createTheme } from '@mui/material/styles';

// Colours come from the house: brick, shutters and lime plaster.
// cssVariables exposes them to the CSS files as var(--mui-palette-*).
const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { main: '#9c4a2c', dark: '#7d3920', contrastText: '#ffffff' },
    secondary: { main: '#4d6f86', light: '#e6edf1' },
    background: { default: '#fbf8f3', paper: '#ffffff' },
    text: { primary: '#2b2723', secondary: '#665f57' },
    divider: '#e6dfd4',
  },
  typography: {
    fontFamily: "'Mulish Variable', system-ui, sans-serif",
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, padding: '10px 24px', fontSize: '1rem' },
      },
    },
  },
});

export default theme;
