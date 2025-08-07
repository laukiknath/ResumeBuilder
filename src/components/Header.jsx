import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Box, Button } from '@mui/material';
import { Description, AccountCircle } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <AppBar position="static" elevation={0} sx={{ background: 'transparent', color: 'primary.main' }}>
      <Toolbar>
        <Description sx={{ mr: 2 }} />
        <Typography 
          variant="h6" 
          component={Link}
          to="/"
          sx={{ 
            flexGrow: 1, 
            fontWeight: 'bold',
            textDecoration: 'none',
            color: 'inherit'
          }}
        >
          Smart Resume Builder
        </Typography>
        
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
          <Button 
            component={Link}
            to="/"
            color="inherit"
            sx={{ textTransform: 'none', fontWeight: 'bold' }}
          >
            Home
          </Button>
          <Button 
            component={Link}
            to="/create-resume"
            color="inherit"
            sx={{ textTransform: 'none', fontWeight: 'bold' }}
          >
            Create Resume
          </Button>
          <Button 
            component={Link}
            to="/templates"
            color="inherit"
            sx={{ textTransform: 'none', fontWeight: 'bold' }}
          >
            Templates
          </Button>
          <Button 
            component={Link}
            to="/about"
            color="inherit"
            sx={{ textTransform: 'none', fontWeight: 'bold' }}
          >
            About
          </Button>
          <Button 
            component={Link}
            to="/contact"
            color="inherit"
            sx={{ textTransform: 'none', fontWeight: 'bold' }}
          >
            Contact
          </Button>
        </Box>
        
        <IconButton color="inherit">
          <AccountCircle />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Header;