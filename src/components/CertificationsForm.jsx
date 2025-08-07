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

const CertificationsForm = ({ data, onChange }) => {
  const addCertification = () => {
    onChange([
      ...data,
      {
        id: Date.now(),
        name: '',
        issuer: '',
        date: '',
        link: '',
      },
    ]);
  };

  const removeCertification = (id) => {
    onChange(data.filter(item => item.id !== id));
  };

  const updateCertification = (id, field, value) => {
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
          Certifications
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Add your professional certifications and credentials
        </Typography>
      </Box>

      {data.map((certification, index) => (
        <Card key={certification.id} sx={{ mb: 3, p: 2 }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Certification {index + 1}</Typography>
              {data.length > 1 && (
                <IconButton onClick={() => removeCertification(certification.id)} color="error">
                  <Delete />
                </IconButton>
              )}
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Certification Name"
                  value={certification.name}
                  onChange={(e) => updateCertification(certification.id, 'name', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Issuing Organization"
                  value={certification.issuer}
                  onChange={(e) => updateCertification(certification.id, 'issuer', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Issue Date"
                  value={certification.date}
                  onChange={(e) => updateCertification(certification.id, 'date', e.target.value)}
                  placeholder="Jun 2023"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Credential Link (Optional)"
                  value={certification.link}
                  onChange={(e) => updateCertification(certification.id, 'link', e.target.value)}
                  placeholder="https://credential-verification-link.com"
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      ))}

      <Button
        variant="outlined"
        startIcon={<Add />}
        onClick={addCertification}
        sx={{ mt: 2 }}
      >
        Add Another Certification
      </Button>
    </motion.div>
  );
};

export default CertificationsForm;