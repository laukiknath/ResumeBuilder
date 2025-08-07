import React from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Grid,
  TextField,
  Button,
  Divider,
  Avatar
} from '@mui/material';
import { 
  Email, 
  Phone, 
  LocationOn,
  Send
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';


const ContactPage = () => {
  return (
    <Box sx={{ flexGrow: 1, py: 4 }}>
        <Header/>
      {/* Hero Section */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        py: 8,
        textAlign: 'center'
      }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 2 }}>
              Contact Us
            </Typography>
            <Typography variant="h5">
              We'd love to hear from you!
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Contact Form and Info */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4 }}>
                Send us a message
              </Typography>
              <Box component="form">
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Your Name"
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Subject"
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Message"
                      multiline
                      rows={6}
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <motion.div whileHover={{ scale: 1.02 }}>
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={<Send />}
                        sx={{
                          py: 1.5,
                          px: 4,
                          fontSize: '1.1rem'
                        }}
                      >
                        Send Message
                      </Button>
                    </motion.div>
                  </Grid>
                </Grid>
              </Box>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4 }}>
                Contact Information
              </Typography>
              <Box sx={{ 
                backgroundColor: 'background.paper',
                borderRadius: 2,
                p: 4,
                boxShadow: 3
              }}>
                {[
                  { icon: <Email color="primary" />, text: 'contact@resumebuilder.com' },
                  { icon: <Phone color="primary" />, text: '+1 (555) 123-4567' },
                  { icon: <LocationOn color="primary" />, text: '123 Resume Street, Job City, JC 10001' }
                ].map((item, index) => (
                  <Box key={index} sx={{ display: 'flex', mb: 3 }}>
                    <Avatar sx={{ 
                      bgcolor: 'primary.light',
                      mr: 2,
                      width: 40,
                      height: 40
                    }}>
                      {item.icon}
                    </Avatar>
                    <Typography variant="h6" sx={{ alignSelf: 'center' }}>
                      {item.text}
                    </Typography>
                  </Box>
                ))}

                <Divider sx={{ my: 4 }} />

                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                  Business Hours
                </Typography>
                <Typography>
                  Monday - Friday: 9:00 AM - 6:00 PM
                </Typography>
                <Typography>
                  Saturday: 10:00 AM - 4:00 PM
                </Typography>
                <Typography>
                  Sunday: Closed
                </Typography>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
      <Footer/>
    </Box>
  );
};

export default ContactPage;