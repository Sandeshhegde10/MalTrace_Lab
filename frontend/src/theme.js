import { createTheme } from '@mui/material/styles';

const sharedTypography = {
  fontFamily: ['"Onest"', 'system-ui', '-apple-system', 'sans-serif'].join(','),
  h1: {
    fontFamily: ['"Syne"', 'system-ui', 'sans-serif'].join(','),
    fontWeight: 600,
    letterSpacing: '-0.025em',
  },
  h2: {
    fontFamily: ['"Syne"', 'system-ui', 'sans-serif'].join(','),
    fontWeight: 600,
    letterSpacing: '-0.025em',
  },
  h3: {
    fontFamily: ['"Syne"', 'system-ui', 'sans-serif'].join(','),
    fontWeight: 600,
    letterSpacing: '-0.02em',
  },
  h4: {
    fontFamily: ['"Syne"', 'system-ui', 'sans-serif'].join(','),
    fontWeight: 600,
    letterSpacing: '-0.015em',
  },
  h5: {
    fontFamily: ['"Space Grotesk"', 'system-ui', 'sans-serif'].join(','),
    fontWeight: 600,
  },
  h6: {
    fontFamily: ['"Space Grotesk"', 'system-ui', 'sans-serif'].join(','),
    fontWeight: 500,
  },
  body1: { fontSize: '1rem', fontWeight: 300, lineHeight: 1.65 },
  body2: { fontSize: '0.9rem', fontWeight: 300, lineHeight: 1.6 },
  caption: {
    fontFamily: ['"JetBrains Mono"', 'monospace'].join(','),
    fontSize: '0.75rem',
    fontWeight: 500,
  },
  button: {
    fontFamily: ['"Space Grotesk"', 'system-ui', 'sans-serif'].join(','),
    fontSize: '0.8125rem',
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
};

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2', contrastText: '#020508' },
    secondary: { main: '#3b82f6', light: '#60a5fa', dark: '#1d4ed8', contrastText: '#ffffff' },
    error: { main: '#e0231c', light: '#ff5a3c', dark: '#991b1b', contrastText: '#ffffff' },
    warning: { main: '#c9a24a', light: '#fbbf24', dark: '#92400e', contrastText: '#020508' },
    success: { main: '#10b981', light: '#34d399', dark: '#065f46', contrastText: '#020508' },
    info: { main: '#06b6d4', light: '#22d3ee', dark: '#0e7490', contrastText: '#020508' },
    background: { default: '#020508', paper: '#050b12' },
    divider: 'rgba(6, 182, 212, 0.16)',
    text: {
      primary: '#dfe7e0',
      secondary: '#9aa8a0',
      disabled: '#536460',
    },
    gradient: {
      primary: 'linear-gradient(135deg, #e0231c 0%, #ff5a3c 100%)',
      navbar: 'rgba(4, 9, 15, 0.82)',
    },
  },
  typography: sharedTypography,
  shape: { borderRadius: 6 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#020508',
          color: '#dfe7e0',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(4, 9, 15, 0.78)',
          backdropFilter: 'blur(18px)',
          borderColor: 'rgba(6, 182, 212, 0.18)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(4, 9, 15, 0.78)',
          backdropFilter: 'blur(18px)',
          border: '1px solid rgba(6, 182, 212, 0.22)',
          borderRadius: 8,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          padding: '10px 22px',
          transition: 'all 0.2s cubic-bezier(0.22, 0.61, 0.36, 1)',
        },
        containedPrimary: {
          backgroundColor: '#e0231c',
          color: '#ffffff',
          boxShadow: '0 4px 20px rgba(224, 35, 28, 0.45)',
          '&:hover': {
            backgroundColor: '#f02820',
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 28px rgba(224, 35, 28, 0.65)',
          },
          '&.Mui-disabled': {
            backgroundColor: 'rgba(223, 231, 224, 0.08)',
            color: '#536460',
            boxShadow: 'none',
          },
        },
        outlinedPrimary: {
          borderColor: 'rgba(6, 182, 212, 0.28)',
          color: '#dfe7e0',
          backgroundColor: 'rgba(6, 182, 212, 0.04)',
          '&:hover': {
            borderColor: '#06b6d4',
            color: '#ffffff',
            backgroundColor: 'rgba(6, 182, 212, 0.12)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: '"JetBrains Mono", monospace',
          letterSpacing: '0.06em',
          borderRadius: 4,
        },
      },
    },
  },
});

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2', contrastText: '#020508' },
    secondary: { main: '#3b82f6', light: '#60a5fa', dark: '#1d4ed8', contrastText: '#ffffff' },
    error: { main: '#e0231c', light: '#ff5a3c', dark: '#991b1b', contrastText: '#ffffff' },
    warning: { main: '#c9a24a', light: '#fbbf24', dark: '#92400e', contrastText: '#020508' },
    success: { main: '#10b981', light: '#34d399', dark: '#065f46', contrastText: '#020508' },
    info: { main: '#06b6d4', light: '#22d3ee', dark: '#0e7490', contrastText: '#020508' },
    background: { default: '#020508', paper: '#050b12' },
    divider: 'rgba(6, 182, 212, 0.16)',
    text: {
      primary: '#dfe7e0',
      secondary: '#9aa8a0',
      disabled: '#536460',
    },
    gradient: {
      primary: 'linear-gradient(135deg, #e0231c 0%, #ff5a3c 100%)',
      navbar: 'rgba(4, 9, 15, 0.82)',
    },
  },
  typography: sharedTypography,
  shape: { borderRadius: 6 },
  components: darkTheme.components,
});

export default null;
