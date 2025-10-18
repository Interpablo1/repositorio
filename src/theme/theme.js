// src/theme/theme.js
import { createTheme } from '@mui/material/styles';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9', // azul suave
    },
    background: {
      default: '#121212', // fondo general
      paper: '#1e1e1e',    // fondo de tarjetas, etc.
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

export default darkTheme;
