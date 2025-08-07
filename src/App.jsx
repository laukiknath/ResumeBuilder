import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import TemplatesPage from './pages/TemplatesPage';
import CreateResumePage from './pages/CreateResumePage';
import SignUp from './pages/Signup';
import AboutPage from './pages/About';
import ContactPage from './pages/Contact';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2563eb',
    },
    secondary: {
      main: '#7c3aed',
    },
    background: {
      default: '#f8fafc',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          padding: '12px 24px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        },
      },
    },
  },
});

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route
            path="/login"
            element={
              isLoggedIn || isGuest ?
                <Navigate to="/" replace /> :
                <LoginPage onLogin={() => setIsLoggedIn(true)}
                  onGuestLogin={() => setIsGuest(true)} />
            }
          />
          <Route path="/signup"
            element={<SignUp />}
          />
          <Route
            path="/"
            element={
              isLoggedIn || isGuest ?
                <HomePage /> :
                <Navigate to="/login" replace />
            }
          />
          <Route
            path="/templates"
            element={
              isLoggedIn || isGuest ?
                <TemplatesPage
                  selectedTemplate={selectedTemplate}
                  onSelectTemplate={setSelectedTemplate}
                /> :
                <Navigate to="/login" replace />
            }
          />
          <Route
            path="/create-resume"
            element={
              isLoggedIn || isGuest ?
                <CreateResumePage selectedTemplate={selectedTemplate} /> :
                <Navigate to="/login" replace />
            }
          />
          <Route
            path="/about"
            element={
              isLoggedIn || isGuest ?
                <AboutPage /> :
                <Navigate to="/login" replace />
            }
          />
          <Route
            path="/contact"
            element={
              isLoggedIn || isGuest ?
                <ContactPage /> :
                <Navigate to="/login" replace />
            }
          />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;