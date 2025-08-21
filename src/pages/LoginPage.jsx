import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {  Container,  Paper,  TextField,  Button,  Typography,  Box,  Avatar,  InputAdornment,
  IconButton,} from '@mui/material';
import {  Email,  Lock,  Visibility,  VisibilityOff,  Description,} from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom'; // Added useNavigate

const LoginPage = ({ onLogin , onGuestLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate(); // Initialize navigate

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    
    if (response.ok) {
      // Login successful
      localStorage.setItem('token', data.token);
      onLogin(); // Your existing login handler
    } else {
      alert(data.message || 'Login failed');
    }
  } catch (error) {
    console.error('Login error:', error);
    alert('Login failed. Please try again.');
  }
};

  const handleGuestLogin = () => {
    onGuestLogin();
    navigate('/'); // Navigate to homepage
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 2,
      }}
    >
      <Container maxWidth="sm">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Paper
            elevation={10}
            sx={{
              padding: 4,
              borderRadius: 3,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar
                sx={{
                  m: 1,
                  bgcolor: 'primary.main',
                  width: 56,
                  height: 56,
                }}
              >
                <Description fontSize="large" />
              </Avatar>

              <Typography component="h1" variant="h4" sx={{ mb: 1, fontWeight: 'bold' }}>
                Resume Builder
              </Typography>

              <Typography variant="body1" color="text.secondary" sx={{ mb: 3, textAlign: 'center' }}>
                Create professional resumes in minutes
              </Typography>

              <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="email"
                  label="Email Address"
                  name="email"
                  autoComplete="email"
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email color="action" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ mb: 2 }}
                />

                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="password"
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{ mb: 3 }}
                />

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    sx={{
                      py: 1.5,
                      fontSize: '1.1rem',
                      background: 'linear-gradient(45deg, #2563eb 30%, #7c3aed 90%)',
                      boxShadow: '0 3px 5px 2px rgba(37, 99, 235, .3)',
                    }}
                  >
                    Sign In
                  </Button>
                </motion.div>

                {/* Added Guest Login Button */}
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    size="large"
                    onClick={handleGuestLogin}
                    sx={{
                      mt: 2,
                      py: 1.5,
                      fontSize: '1.1rem',
                      color: '#2563eb',
                      borderColor: '#2563eb',
                      '&:hover': {
                        borderColor: '#1d4ed8',
                      },
                    }}
                  >
                    Proceed as Guest
                  </Button>
                </motion.div>

                <Typography
                  variant="body2"
                  sx={{ mt: 2, textAlign: 'center' }}
                >
                  Don't have an account?{' '}
                  <Link
                    to="/signup"
                    style={{
                      color: '#2563eb',
                      fontWeight: 'bold',
                      textDecoration: 'none',
                    }}
                  >
                    Sign Up
                  </Link>
                </Typography>
              </Box>
            </Box>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default LoginPage;