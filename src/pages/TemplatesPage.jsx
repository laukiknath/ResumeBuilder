import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Button,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Chip,
} from '@mui/material';
import {
  ArrowBack,
  Check,
  Description,
} from '@mui/icons-material';
import axios from 'axios';
import Footer from '../components/Footer';
import Header from '../components/Header';
import modern from '../assets/modern.png';
import classic from '../assets/classic.png';
import creative from '../assets/creative.png';

const TemplatesPage = ({ selectedTemplate, onSelectTemplate }) => {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState({});

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/templates');
      setTemplates(response.data);
    } catch (error) {
      console.error('Error fetching templates:', error);
      // Fallback templates
      setTemplates({
        modern: {
          name: 'Modern Professional',
          description: 'Clean and contemporary design with blue accents',
          preview: modern
        },
        classic: {
          name: 'Classic Traditional',
          description: 'Traditional layout with elegant typography',
          preview: classic
        },
        creative: {
          name: 'Creative Designer',
          description: 'Bold and colorful design for creative professionals',
          preview: creative
        }
      });
    }
  };

  const handleSelectTemplate = (templateId) => {
    onSelectTemplate(templateId);
    localStorage.setItem('selectedTemplate', templateId);
  };

  const templatePreviews = {
    modern: modern,
    classic: classic,
    creative: creative
  };

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header */}
      <Header/>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            sx={{ textAlign: 'center', mb: 2, fontWeight: 'bold' }}
          >
            Select a Resume Template
          </Typography>
          
          <Typography
            variant="h6"
            component="p"
            sx={{ textAlign: 'center', mb: 6, color: 'text.secondary' }}
          >
            Choose from our professionally designed templates to make your resume stand out
          </Typography>

          <Grid container spacing={4}>
            {Object.entries(templates).map(([templateId, template], index) => (
              <Grid item xs={12} sm={6} md={4} key={templateId}>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      cursor: 'pointer',
                      position: 'relative',
                      border: selectedTemplate === templateId ? '3px solid' : '1px solid',
                      borderColor: selectedTemplate === templateId ? 'primary.main' : 'divider',
                      transition: 'all 0.3s ease-in-out',
                      '&:hover': {
                        boxShadow: 6,
                        transform: 'translateY(-5px)',
                      },
                    }}
                    onClick={() => handleSelectTemplate(templateId)}
                  >
                    {selectedTemplate === templateId && (
                      <Chip
                        icon={<Check />}
                        label="Selected"
                        color="primary"
                        sx={{
                          position: 'absolute',
                          top: 16,
                          right: 16,
                          zIndex: 1,
                        }}
                      />
                    )}
                    
                    <CardMedia
                      component="img"
                      height="300"
                      image={templatePreviews[templateId]}
                      alt={template.name}
                      sx={{ objectFit: 'cover' }}
                    />
                    
                    <CardContent>
                      <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
                        {template.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {template.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/create-resume')}
                sx={{
                  py: 2,
                  px: 4,
                  fontSize: '1.1rem',
                  background: 'linear-gradient(45deg, #2563eb 30%, #7c3aed 90%)',
                  boxShadow: '0 3px 5px 2px rgba(37, 99, 235, .3)',
                }}
              >
                Continue with Selected Template
              </Button>
            </motion.div>
          </Box>
        </motion.div>
      </Container>
      <Footer/>
    </Box>
  );
};

export default TemplatesPage;