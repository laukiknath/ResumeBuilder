import React from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Grid,
  Card,
  CardContent,
  Avatar
} from '@mui/material';
import { 
  People, 
  Work, 
  School,
  Code
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AboutPage = () => {
  const features = [
    {
      icon: <People fontSize="large" />,
      title: 'Our Mission',
      description: 'To empower job seekers with tools that make resume building effortless and effective.'
    },
    {
      icon: <Work fontSize="large" />,
      title: 'Professional Results',
      description: 'Templates designed by HR professionals to maximize your chances'
    },
    {
      icon: <School fontSize="large" />,
      title: 'Continuous Learning',
      description: 'We constantly update our platform based on hiring trends'
    },
    {
      icon: <Code fontSize="large" />,
      title: 'Innovative Technology',
      description: 'Leveraging AI to help you craft the perfect resume'
    }
  ];

  return (
    
    <Box sx={{ flexGrow: 1, py: 4 }}>
    <Header/>
      {/* Hero Section */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        py: 4,
        textAlign: 'center'
      }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 2 }}>
              About Smart Resume Builder
            </Typography>
            <Typography variant="h5" sx={{ maxWidth: 800, mx: 'auto' }}>
              We're revolutionizing the way people create resumes for the modern job market
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Card sx={{ 
                  height: '100%',
                  textAlign: 'center',
                  p: 3,
                  boxShadow: 3
                }}>
                  <Avatar sx={{ 
                    bgcolor: 'primary.main',
                    width: 60,
                    height: 60,
                    mx: 'auto',
                    mb: 2
                  }}>
                    {feature.icon}
                  </Avatar>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Team Section */}
      <Box sx={{ 
        backgroundColor: 'background.paper',
        py: 8
      }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" sx={{ fontWeight: 'bold', mb: 6 }}>
            Meet Our Team
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {[
              { name: 'Alex Johnson', role: 'Founder & CEO' },
              { name: 'Sarah Chen', role: 'Product Designer' },
              { name: 'Michael Brown', role: 'Lead Developer' }
            ].map((member, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card sx={{ textAlign: 'center', p: 3 }}>
                  <Avatar 
                    src={`https://i.pravatar.cc/150?img=${index + 10}`}
                    sx={{ 
                      width: 120, 
                      height: 120, 
                      mx: 'auto',
                      mb: 2
                    }} 
                  />
                  <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                    {member.name}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {member.role}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Footer/>
    </Box>
  );
};

export default AboutPage;