import React from 'react';
import { motion } from 'framer-motion';
import {
  TextField,
  Typography,
  Grid,
  Box,
} from '@mui/material';

const PersonalInfoForm = ({ data, onChange }) => {
  const handleChange = (field) => (event) => {
    onChange({
      ...data,
      [field]: event.target.value,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
          Personal Information
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Let's start with your basic contact details
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Full Name"
            value={data.name}
            onChange={handleChange('name')}
            required
            variant="outlined"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={data.email}
            onChange={handleChange('email')}
            required
            variant="outlined"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Phone Number"
            value={data.phone}
            onChange={handleChange('phone')}
            required
            variant="outlined"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Address"
            value={data.address}
            onChange={handleChange('address')}
            required
            variant="outlined"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="LinkedIn Profile"
            value={data.linkedin}
            onChange={handleChange('linkedin')}
            variant="outlined"
            placeholder="https://linkedin.com/in/yourprofile"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Website/Portfolio"
            value={data.website}
            onChange={handleChange('website')}
            variant="outlined"
            placeholder="https://yourwebsite.com"
          />
        </Grid>
      </Grid>
    </motion.div>
  );
};

export default PersonalInfoForm;