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
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';

const EducationForm = ({ data, onChange }) => {
  const addEducation = () => {
    onChange([
      ...data,
      {
        id: Date.now(),
        degree: '',
        institution: '',
        startDate: '',
        endDate: '',
        gpa: '',
        description: '',
      },
    ]);
  };

  const removeEducation = (id) => {
    onChange(data.filter(item => item.id !== id));
  };

  const updateEducation = (id, field, value) => {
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
          Education
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Add your educational background and qualifications
        </Typography>
      </Box>

      {data.map((education, index) => (
        <Card key={education.id} sx={{ mb: 3, p: 2 }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Education {index + 1}</Typography>
              {data.length > 1 && (
                <IconButton onClick={() => removeEducation(education.id)} color="error">
                  <Delete />
                </IconButton>
              )}
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Degree/Certificate"
                  value={education.degree}
                  onChange={(e) => updateEducation(education.id, 'degree', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Institution"
                  value={education.institution}
                  onChange={(e) => updateEducation(education.id, 'institution', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Start Date"
                  value={education.startDate}
                  onChange={(e) => updateEducation(education.id, 'startDate', e.target.value)}
                  placeholder="Sep 2018"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="End Date"
                  value={education.endDate}
                  onChange={(e) => updateEducation(education.id, 'endDate', e.target.value)}
                  placeholder="May 2022"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="GPA (Optional)"
                  value={education.gpa}
                  onChange={(e) => updateEducation(education.id, 'gpa', e.target.value)}
                  placeholder="3.8/4.0"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description (Optional)"
                  multiline
                  rows={3}
                  value={education.description}
                  onChange={(e) => updateEducation(education.id, 'description', e.target.value)}
                  placeholder="Relevant coursework, honors, activities..."
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      ))}

      <Button
        variant="outlined"
        startIcon={<Add />}
        onClick={addEducation}
        sx={{ mt: 2 }}
      >
        Add Another Education
      </Button>
    </motion.div>
  );
};

export default EducationForm;