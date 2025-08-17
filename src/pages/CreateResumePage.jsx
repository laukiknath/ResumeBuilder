import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Container,
  Typography,
  Button,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  ArrowBack,
  Description,
  Download,
} from '@mui/icons-material';
import axios from 'axios';

// Import form components
import PersonalInfoForm from '../components/PersonalInfoForm';
import EducationForm from '../components/EducationForm';
import WorkExperienceForm from '../components/WorkExperienceForm';
import SkillsForm from '../components/SkillsForm';
import ProjectsForm from '../components/ProjectsForm';
import CertificationsForm from '../components/CertificationsForm';
import ProfileSummaryForm from '../components/ProfileSummaryForm';
import Footer from '../components/Footer';
import Header from '../components/Header';

const steps = [
  'Personal Info',
  'Education',
  'Work Experience',
  'Skills',
  'Projects',
  'Certifications',
  'Profile Summary',
];

const CreateResumePage = ({ selectedTemplate }) => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const [resumeData, setResumeData] = useState({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      address: '',
      linkedin: '',
      website: '',
    },
    education: [],
    workExperience: [],
    skills: [],
    projects: [],
    certifications: [],
    profileSummary: '',
  });

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleDataChange = (section, data) => {
    setResumeData(prev => ({
      ...prev,
      [section]: data,
    }));
  };

  // const handleGenerateResume = async () => {
  //   setIsGenerating(true);
  //   setError('');

  //   try {
  //     const response = await axios.post(
  //       'http://localhost:5000/api/generate-resume',
  //       {
  //         resumeData,
  //         template: selectedTemplate || 'modern',
  //       },
  //       {
  //         responseType: 'blob',
  //       }
  //     );

  //     // Create blob link to download
  //     const url = window.URL.createObjectURL(new Blob([response.data]));
  //     const link = document.createElement('a');
  //     link.href = url;
  //     link.setAttribute('download', `resume_${resumeData.personalInfo.name.replace(/\s+/g, '_')}.pdf`);
  //     document.body.appendChild(link);
  //     link.click();
  //     link.remove();
  //     window.URL.revokeObjectURL(url);

  //     // Save to localStorage
  //     const savedResumes = JSON.parse(localStorage.getItem('savedResumes') || '[]');
  //     savedResumes.unshift({
  //       id: Date.now(),
  //       name: resumeData.personalInfo.name,
  //       template: selectedTemplate,
  //       createdAt: new Date().toISOString(),
  //       data: resumeData,
  //     });
  //     localStorage.setItem('savedResumes', JSON.stringify(savedResumes.slice(0, 10))); // Keep last 10

  //   } catch (error) {
  //     console.error('Error generating resume:', error);
  //     console.error('Error response:', error.response);
      
  //     let errorMessage = 'Failed to generate resume. Please try again.';
      
  //     if (error.response) {
  //       // Server responded with error
  //       if (error.response.data && typeof error.response.data === 'object') {
  //         errorMessage = error.response.data.error || error.response.data.details || errorMessage;
  //       } else if (typeof error.response.data === 'string') {
  //         errorMessage = error.response.data;
  //       }
  //     } else if (error.request) {
  //       // Network error
  //       errorMessage = 'Network error. Please check if the server is running.';
  //     } else {
  //       // Other error
  //       errorMessage = error.message || errorMessage;
  //     }
      
  //     setError(errorMessage);
  //   } finally {
  //     setIsGenerating(false);
  //   }
  // };

  const handleGenerateResume = async () => {
    setIsGenerating(true);
    setError('');

    try {
      const response = await axios.post(
        'http://localhost:5000/api/generate-resume',
        {
          resumeData,
          template: selectedTemplate || 'modern',
        },
        {
          responseType: 'blob',
        }
      );

      // Create blob link to download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `resume_${resumeData.personalInfo.name.replace(/\s+/g, '_')}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      // Save to localStorage
      const savedResumes = JSON.parse(localStorage.getItem('savedResumes') || '[]');
      savedResumes.unshift({
        id: Date.now(),
        name: resumeData.personalInfo.name,
        template: selectedTemplate,
        createdAt: new Date().toISOString(),
        data: resumeData,
      });
      localStorage.setItem('savedResumes', JSON.stringify(savedResumes.slice(0, 10))); // Keep last 10

    } catch (error) {
      console.error('Error generating resume:', error);
      console.error('Error response:', error.response);
      
      let errorMessage = 'Failed to generate resume. Please try again.';
      
      if (error.response) {
        // Server responded with an error status code (e.g., 500)
        errorMessage = 'An error occurred on the server. Please check the server logs.';
      } else if (error.request) {
        // The request was made but no response was received
        errorMessage = 'Network error. Please check if the server is running.';
      } else {
        // Something else happened while setting up the request
        errorMessage = error.message || errorMessage;
      }
      
      setError(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <PersonalInfoForm
            data={resumeData.personalInfo}
            onChange={(data) => handleDataChange('personalInfo', data)}
          />
        );
      case 1:
        return (
          <EducationForm
            data={resumeData.education}
            onChange={(data) => handleDataChange('education', data)}
          />
        );
      case 2:
        return (
          <WorkExperienceForm
            data={resumeData.workExperience}
            onChange={(data) => handleDataChange('workExperience', data)}
          />
        );
      case 3:
        return (
          <SkillsForm
            data={resumeData.skills}
            onChange={(data) => handleDataChange('skills', data)}
          />
        );
      case 4:
        return (
          <ProjectsForm
            data={resumeData.projects}
            onChange={(data) => handleDataChange('projects', data)}
          />
        );
      case 5:
        return (
          <CertificationsForm
            data={resumeData.certifications}
            onChange={(data) => handleDataChange('certifications', data)}
          />
        );
      case 6:
        return (
          <ProfileSummaryForm
            data={resumeData.profileSummary}
            onChange={(data) => handleDataChange('profileSummary', data)}
          />
        );
      default:
        return 'Unknown step';
    }
  };

  const isStepValid = (step) => {
    switch (step) {
      case 0:
        return resumeData.personalInfo.name && resumeData.personalInfo.email && resumeData.personalInfo.phone;
      case 1:
        return resumeData.education.length > 0;
      case 2:
        return true; // Work experience is optional
      case 3:
        return resumeData.skills.length > 0;
      case 4:
        return true; // Projects are optional
      case 5:
        return true; // Certifications are optional
      case 6:
        return resumeData.profileSummary.trim().length > 0;
      default:
        return false;
    }
  };

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header */}
      <Header/>

      <Container maxWidth="md" sx={{ py: 4 }}>
        {/* Stepper */}
        <Paper elevation={1} sx={{ p: 3, mb: 4 }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Form Content */}
        <Paper elevation={2} sx={{ p: 4, mb: 4 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              {renderStepContent(activeStep)}
            </motion.div>
          </AnimatePresence>
        </Paper>

        {/* Navigation Buttons */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
            size="large"
          >
            Back
          </Button>

          <Box sx={{ display: 'flex', gap: 2 }}>
            {activeStep === steps.length - 1 ? (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="contained"
                  size="large"
                  onClick={handleGenerateResume}
                  disabled={!isStepValid(activeStep) || isGenerating}
                  startIcon={isGenerating ? <CircularProgress size={20} /> : <Download />}
                  sx={{
                    py: 1.5,
                    px: 4,
                    background: 'linear-gradient(45deg, #2563eb 30%, #7c3aed 90%)',
                    boxShadow: '0 3px 5px 2px rgba(37, 99, 235, .3)',
                  }}
                >
                  {isGenerating ? 'Generating...' : 'Generate Resume'}
                </Button>
              </motion.div>
            ) : (
              <Button
                variant="contained"
                onClick={handleNext}
                disabled={!isStepValid(activeStep)}
                size="large"
              >
                Next
              </Button>
            )}
          </Box>
        </Box>
      </Container>
      <Footer/>
    </Box>
  );
};

export default CreateResumePage;