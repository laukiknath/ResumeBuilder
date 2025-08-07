import React from 'react';
import { motion } from 'framer-motion';
import {
  TextField,
  Typography,
  Grid,
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';

const WorkExperienceForm = ({ data, onChange }) => {
  const addExperience = () => {
    onChange([
      ...data,
      {
        id: Date.now(),
        position: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
      },
    ]);
  };

  const removeExperience = (id) => {
    onChange(data.filter(item => item.id !== id));
  };

  const updateExperience = (id, field, value) => {
    onChange(
      data.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
          Work Experience
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Detail your professional experience and achievements
        </Typography>
      </Box>

      {data.map((experience, index) => (
        <Card key={experience.id} sx={{ mb: 3, p: 2 }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Experience {index + 1}</Typography>
              {data.length > 1 && (
                <IconButton onClick={() => removeExperience(experience.id)} color="error">
                  <Delete />
                </IconButton>
              )}
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Job Title"
                  value={experience.position}
                  onChange={(e) => updateExperience(experience.id, 'position', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Company"
                  value={experience.company}
                  onChange={(e) => updateExperience(experience.id, 'company', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Location"
                  value={experience.location}
                  onChange={(e) => updateExperience(experience.id, 'location', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Start Date"
                  value={experience.startDate}
                  onChange={(e) => updateExperience(experience.id, 'startDate', e.target.value)}
                  placeholder="Jan 2022"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="End Date"
                  value={experience.endDate}
                  onChange={(e) => updateExperience(experience.id, 'endDate', e.target.value)}
                  placeholder="Dec 2023"
                  disabled={experience.current}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={experience.current}
                      onChange={(e) => updateExperience(experience.id, 'current', e.target.checked)}
                    />
                  }
                  label="I currently work here"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Job Description"
                  multiline
                  rows={4}
                  value={experience.description}
                  onChange={(e) => updateExperience(experience.id, 'description', e.target.value)}
                  placeholder="• Led a team of 5 developers in building scalable web applications&#10;• Improved system performance by 40% through code optimization"
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      ))}

      <Button
        variant="outlined"
        startIcon={<Add />}
        onClick={addExperience}
        sx={{ mt: 2 }}
      >
        Add Another Experience
      </Button>
    </motion.div>
  );
};

export default WorkExperienceForm;