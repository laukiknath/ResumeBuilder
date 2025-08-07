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

const ProjectsForm = ({ data, onChange }) => {
  const addProject = () => {
    onChange([
      ...data,
      {
        id: Date.now(),
        name: '',
        description: '',
        technologies: '',
        link: '',
        startDate: '',
        endDate: '',
      },
    ]);
  };

  const removeProject = (id) => {
    onChange(data.filter(item => item.id !== id));
  };

  const updateProject = (id, field, value) => {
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
          Projects
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Showcase your notable projects and achievements
        </Typography>
      </Box>

      {data.map((project, index) => (
        <Card key={project.id} sx={{ mb: 3, p: 2 }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Project {index + 1}</Typography>
              {data.length > 1 && (
                <IconButton onClick={() => removeProject(project.id)} color="error">
                  <Delete />
                </IconButton>
              )}
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Project Name"
                  value={project.name}
                  onChange={(e) => updateProject(project.id, 'name', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Technologies Used"
                  value={project.technologies}
                  onChange={(e) => updateProject(project.id, 'technologies', e.target.value)}
                  placeholder="React, Node.js, MongoDB"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Start Date"
                  value={project.startDate}
                  onChange={(e) => updateProject(project.id, 'startDate', e.target.value)}
                  placeholder="Jan 2023"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="End Date"
                  value={project.endDate}
                  onChange={(e) => updateProject(project.id, 'endDate', e.target.value)}
                  placeholder="Mar 2023"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Project Link (Optional)"
                  value={project.link}
                  onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                  placeholder="https://github.com/username/project"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Project Description"
                  multiline
                  rows={4}
                  value={project.description}
                  onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                  placeholder="Developed a full-stack e-commerce application with user authentication..."
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      ))}

      <Button
        variant="outlined"
        startIcon={<Add />}
        onClick={addProject}
        sx={{ mt: 2 }}
      >
        Add Another Project
      </Button>
    </motion.div>
  );
};

export default ProjectsForm;