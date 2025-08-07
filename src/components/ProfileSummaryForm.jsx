import React from 'react';
import { motion } from 'framer-motion';
import {
  TextField,
  Typography,
  Box,
} from '@mui/material';

const ProfileSummaryForm = ({ data, onChange }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
          Professional Summary
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Write a compelling summary that highlights your key strengths and career objectives
        </Typography>
      </Box>

      <TextField
        fullWidth
        label="Profile Summary"
        multiline
        rows={6}
        value={data}
        onChange={(e) => onChange(e.target.value)}
        placeholder="A passionate software developer with 5+ years of experience in building scalable web applications. Skilled in React, Node.js, and cloud technologies. Seeking to leverage my expertise in full-stack development to contribute to innovative projects..."
        required
        helperText="Tip: Keep it concise (2-4 sentences) and focus on your most relevant skills and achievements."
      />
    </motion.div>
  );
};

export default ProfileSummaryForm;