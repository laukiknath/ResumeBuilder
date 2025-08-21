import React from 'react';
import { Box, Container, Typography, Grid, IconButton } from '@mui/material';
import { Facebook, Twitter, LinkedIn, GitHub } from '@mui/icons-material';
import { Link , useNavigate } from 'react-router-dom'; // Add these imports

const Footer = () => {
  const navigate = useNavigate(); // Initialize navigate

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'primary.main',
        color: 'white',
        py: 6,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Smart Resume Builder
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Create professional resumes that get you noticed by employers.
            </Typography>
            <Box>
              <IconButton aria-label="Facebook" sx={{ color: 'white' }}>
                <Facebook />
              </IconButton>
              <a href="https://x.com/laukiknath" target="_blank">
              <IconButton aria-label="Twitter" sx={{ color: 'white' }}>
                <Twitter />
              </IconButton>
              </a>
              <a href="https://www.linkedin.com/in/laukik-nath-jagbandhu-70b43026a/" target="_blank" rel="noopener">
              <IconButton aria-label="LinkedIn" sx={{ color: 'white' }}>
                <LinkedIn />
              </IconButton>
              </a>
              <a href="https://github.com/laukiknath" target="_blank" rel="noopener">
              <IconButton aria-label="GitHub" sx={{ color: 'white' }}>
                <GitHub />
              </IconButton>
              </a>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Quick Links
            </Typography>
            <Link 
              to="/" 
              style={{ 
                color: 'white', 
                display: 'block', 
                marginBottom: '8px',
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' }
              }}
            >
              Home
            </Link>
            <Link 
              to="/templates" 
              style={{ 
                color: 'white', 
                display: 'block', 
                marginBottom: '8px',
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' }
              }}
            >
              Templates
            </Link>
            <Link 
              to="/create-resume" 
              style={{ 
                color: 'white', 
                display: 'block', 
                marginBottom: '8px',
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' }
              }}
            >
              Create Resume
            </Link>
            <Link 
              to="/about" 
              style={{ 
                color: 'white', 
                display: 'block', 
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' }
              }}
            >
              About Us
            </Link>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Contact Us
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Email: contact@resumebuilder.com
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Phone: +1 (123) 456-7890
            </Typography>
            <Typography variant="body2">
              Address: 123 Resume St, Job City
            </Typography>
          </Grid>
        </Grid>
        <Box sx={{ pt: 4, mt: 4, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Typography variant="body2" align="center">
            © {new Date().getFullYear()} Smart Resume Builder. All rights reserved.
            <br/> Made by Laukik Nath & Ujjwal Kumar
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;