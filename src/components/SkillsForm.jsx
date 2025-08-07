import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TextField,
  Typography,
  Box,
  Button,
  Chip,
  Grid,
} from '@mui/material';
import { Add } from '@mui/icons-material';

const SkillsForm = ({ data, onChange }) => {
  const [newSkill, setNewSkill] = useState('');

  const addSkill = () => {
    if (newSkill.trim() && !data.includes(newSkill.trim())) {
      onChange([...data, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    onChange(data.filter(skill => skill !== skillToRemove));
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addSkill();
    }
  };

  const commonSkills = [
    'JavaScript', 'Python', 'React', 'Node.js', 'TypeScript', 'HTML/CSS',
    'Java', 'C++', 'SQL', 'MongoDB', 'AWS', 'Docker', 'Git', 'REST APIs',
    'GraphQL', 'Vue.js', 'Angular', 'Express.js', 'Spring Boot', 'Django',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
          Skills
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Add your technical and professional skills
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <TextField
            fullWidth
            label="Add a skill"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g., React, Python, Project Management"
          />
          <Button
            variant="contained"
            onClick={addSkill}
            startIcon={<Add />}
            sx={{ minWidth: 120 }}
          >
            Add
          </Button>
        </Box>

        {data.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Your Skills
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {data.map((skill, index) => (
                <Chip
                  key={index}
                  label={skill}
                  onDelete={() => removeSkill(skill)}
                  color="primary"
                  variant="outlined"
                />
              ))}
            </Box>
          </Box>
        )}

        <Typography variant="h6" gutterBottom>
          Popular Skills (Click to add)
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {commonSkills
            .filter(skill => !data.includes(skill))
            .map((skill) => (
              <Chip
                key={skill}
                label={skill}
                onClick={() => onChange([...data, skill])}
                variant="outlined"
                sx={{ cursor: 'pointer' }}
              />
            ))}
        </Box>
      </Box>
    </motion.div>
  );
};

export default SkillsForm;