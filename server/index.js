import express from 'express';
import cors from 'cors';
import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import authRoutes from './routes/auth.js';

dotenv.config();
connectDB();

// console.log('Environment variables loaded:');
// console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'Exists' : 'Missing');
// console.log('PORT:', process.env.PORT);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

// Middleware
//app.use(cors());

// Update CORS configuration

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.options('*', cors());

app.use(express.json({ limit: '10mb' }));

app.use('/api/auth',authRoutes);

// Resume templates
const templates = {
  modern: {
    name: 'Modern Professional',
    description: 'Clean and contemporary design with blue accents',
    preview: '/templates/modern-preview.jpg'
  },
  classic: {
    name: 'Classic Traditional',
    description: 'Traditional layout with elegant typography',
    preview: '/templates/classic-preview.jpg'
  },
  creative: {
    name: 'Creative Designer',
    description: 'Bold and colorful design for creative professionals',
    preview: '/templates/creative-preview.jpg'
  }
};

// Generate HTML for resume based on template
const generateResumeHTML = (data, templateType = 'modern') => {
  const { personalInfo = {}, education = [], workExperience = [], skills = [], projects = [], certifications = [], profileSummary = '' } = data;
  
  const baseStyles = `
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; }
      .container { max-width: 800px; margin: 0 auto; padding: 40px; }
      .header { text-align: center; margin-bottom: 30px; }
      .name { font-size: 32px; font-weight: bold; margin-bottom: 10px; }
      .contact { font-size: 14px; color: #666; margin-bottom: 5px; }
      .section { margin-bottom: 25px; }
      .section-title { font-size: 18px; font-weight: bold; margin-bottom: 15px; padding-bottom: 5px; }
      .item { margin-bottom: 15px; }
      .item-title { font-weight: bold; font-size: 16px; }
      .item-subtitle { color: #666; font-size: 14px; margin-bottom: 5px; }
      .item-description { font-size: 14px; line-height: 1.5; }
      .skills-list { display: flex; flex-wrap: wrap; gap: 10px; }
      .skill-tag { background: #f0f0f0; padding: 5px 10px; border-radius: 15px; font-size: 12px; }
    </style>
  `;

  let templateStyles = '';
  
  if (templateType === 'modern') {
    templateStyles = `
      <style>
        .name { color: #2563eb; }
        .section-title { color: #2563eb; border-bottom: 2px solid #2563eb; }
        .skill-tag { background: #dbeafe; color: #2563eb; }
      </style>
    `;
  } else if (templateType === 'classic') {
    templateStyles = `
      <style>
        .name { color: #1f2937; }
        .section-title { color: #1f2937; border-bottom: 1px solid #d1d5db; }
        .skill-tag { background: #f3f4f6; color: #374151; }
      </style>
    `;
  } else if (templateType === 'creative') {
    templateStyles = `
      <style>
        .name { color: #7c3aed; }
        .section-title { color: #7c3aed; border-bottom: 2px solid #a855f7; }
        .skill-tag { background: #ede9fe; color: #7c3aed; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 10px; }
        .name, .contact { color: white; }
      </style>
    `;
  }

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      ${baseStyles}
      ${templateStyles}
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="name">${personalInfo.name || 'Your Name'}</div>
          <div class="contact">${personalInfo.email || 'email@example.com'} | ${personalInfo.phone || 'Phone'}</div>
          <div class="contact">${personalInfo.address || 'Address'}</div>
          ${personalInfo.linkedin ? `<div class="contact">${personalInfo.linkedin}</div>` : ''}
          ${personalInfo.website ? `<div class="contact">${personalInfo.website}</div>` : ''}
        </div>

        ${profileSummary ? `
          <div class="section">
            <div class="section-title">PROFESSIONAL SUMMARY</div>
            <div class="item-description">${profileSummary}</div>
          </div>
        ` : ''}

        ${workExperience && workExperience.length > 0 ? `
          <div class="section">
            <div class="section-title">WORK EXPERIENCE</div>
            ${workExperience.map(exp => `
              <div class="item">
                <div class="item-title">${exp.position || 'Position'}</div>
                <div class="item-subtitle">${exp.company || 'Company'} | ${exp.location || 'Location'} | ${exp.startDate || 'Start Date'} - ${exp.current ? 'Present' : (exp.endDate || 'End Date')}</div>
                ${exp.description ? `<div class="item-description">${exp.description.replace(/\n/g, '<br>')}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${education && education.length > 0 ? `
          <div class="section">
            <div class="section-title">EDUCATION</div>
            ${education.map(edu => `
              <div class="item">
                <div class="item-title">${edu.degree || 'Degree'}</div>
                <div class="item-subtitle">${edu.institution || 'Institution'} | ${edu.startDate || 'Start Date'} - ${edu.endDate || 'End Date'}</div>
                ${edu.gpa ? `<div class="item-description">GPA: ${edu.gpa}</div>` : ''}
                ${edu.description ? `<div class="item-description">${edu.description}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${skills && skills.length > 0 ? `
          <div class="section">
            <div class="section-title">SKILLS</div>
            <div class="skills-list">
              ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
          </div>
        ` : ''}

        ${projects && projects.length > 0 ? `
          <div class="section">
            <div class="section-title">PROJECTS</div>
            ${projects.map(project => `
              <div class="item">
                <div class="item-title">${project.name || 'Project Name'}</div>
                <div class="item-subtitle">${project.startDate || 'Start Date'} - ${project.endDate || 'End Date'}</div>
                <div class="item-description">${project.description || 'Project description'}</div>
                <div class="item-description"><strong>Technologies:</strong> ${project.technologies || 'Technologies used'}</div>
                ${project.link ? `<div class="item-description"><strong>Link:</strong> ${project.link}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${certifications && certifications.length > 0 ? `
          <div class="section">
            <div class="section-title">CERTIFICATIONS</div>
            ${certifications.map(cert => `
              <div class="item">
                <div class="item-title">${cert.name || 'Certification Name'}</div>
                <div class="item-subtitle">${cert.issuer || 'Issuer'} | ${cert.date || 'Date'}</div>
                ${cert.link ? `<div class="item-description">${cert.link}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    </body>
    </html>
  `;
};

// API Routes
app.get('/api/templates', (req, res) => {
  res.json(templates);
});

// Test endpoint to check if Puppeteer is working
app.get('/api/test-puppeteer', async (req, res) => {
  let browser;
  try {
    console.log('Testing Puppeteer...');
    browser = await puppeteer.launch({
      headless: 'new',
      executablePath: puppeteer.executablePath(),
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--disable-gpu'
      ]
    });
    
    const page = await browser.newPage();
    await page.setContent('<html><body><h1>Test</h1></body></html>');
    const pdf = await page.pdf({ format: 'A4' });
    
    res.setHeader('Content-Type', 'application/pdf');
    res.send(pdf);
  } catch (error) {
    console.error('Puppeteer test error:', error);
    res.status(500).json({ error: 'Puppeteer test failed', details: error.message });
  } finally {
    if (browser) {
      try {
        await browser.close();
        console.log('Browser closed successfully');
      } catch (e) {
        console.error('Browser close error:', e);
      }
    }
  }
});

// app.post('/api/generate-resume', async (req, res) => {


//   let browser;
//   try {
//     console.log('Received request to generate resume');
//     console.log('Request body:', JSON.stringify(req.body, null, 2));
//     const { resumeData, template = 'modern' } = req.body;
    
//     if (!resumeData?.personalInfo?.name) {
//       console.error('Invalid data received:', { personalInfo: resumeData?.personalInfo });
//       return res.status(400).json({ 
//         error: 'Invalid resume data provided',
//         requiredFields: ['personalInfo.name', 'personalInfo.email']
//       });
//     }

//     console.log('Generating HTML...');
//     const html = generateResumeHTML(resumeData, template);
//     console.log('HTML generated successfully');
//     console.log('HTML length:', html.length);
//     console.log('HTML preview (first 500 chars):', html.substring(0, 500));
    
//     // Enhanced Puppeteer launch options
//     console.log('Launching browser...');
//     browser = await puppeteer.launch({
//       headless: 'new',
//       executablePath: puppeteer.executablePath(),
//       args: [
//         '--no-sandbox',
//         '--disable-setuid-sandbox',
//         '--disable-dev-shm-usage',
//         '--disable-accelerated-2d-canvas',
//         '--disable-gpu'
//       ],
//       defaultViewport: null
//     });
//     console.log('Browser launched successfully');
    
//     const page = await browser.newPage();
//     console.log('New page created');

//     await page.setContent(html, { 
//       waitUntil: ['domcontentloaded', 'networkidle0'] 
//     });
//     console.log('Content set successfully');
    
//     // Corrected delay method
//     await new Promise(resolve => setTimeout(resolve, 500));
    
//     console.log('Generating PDF...');
//     const pdf = await page.pdf({
//       format: 'A4',
//       printBackground: true,
//       margin: {
//         top: '20px',
//         right: '20px',
//         bottom: '20px',
//         left: '20px'
//       }
//     });
//     console.log('PDF generated successfully');

//     const fileName = `resume_${resumeData.personalInfo.name.replace(/\s+/g, '_')}.pdf`;
    
//     // Set proper headers
//     res.setHeader('Content-Type', 'application/pdf');
//     res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
//     res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');
    
//     console.log('Sending PDF response');
//     return res.send(pdf);
    
//   } catch (error) {
//     console.error('PDF Generation Error:', error);
//     console.error('Error stack:', error.stack);
//     return res.status(500).json({ 
//       error: 'Failed to generate PDF',
//       details: error.message,
//       stack: error.stack
//     });
//   } finally {
//     if (browser) {
//       try {
//         await browser.close();
//         console.log('Browser closed successfully');
//       } catch (e) {
//         console.error('Browser close error:', e);
//       }
//     }
//   }
// });

// app.post('/api/generate-resume', async (req, res) => {
//   let browser;
//   try {
//     console.log('Received request to generate resume');
//     const { resumeData, template = 'modern' } = req.body;
    
//     if (!resumeData?.personalInfo?.name) {
//       console.error('Invalid data received:', { personalInfo: resumeData?.personalInfo });
//       return res.status(400).json({ 
//         error: 'Invalid resume data provided',
//         requiredFields: ['personalInfo.name', 'personalInfo.email']
//       });
//     }

//     console.log('Generating HTML...');
//     const html = generateResumeHTML(resumeData, template);
//     console.log('HTML generated successfully');
    
//     console.log('Launching browser...');
//     browser = await puppeteer.launch({
//       headless: 'new',
//       executablePath: puppeteer.executablePath(),
//       args: [
//         '--no-sandbox',
//         '--disable-setuid-sandbox',
//         '--disable-dev-shm-usage',
//         '--disable-accelerated-2d-canvas',
//         '--disable-gpu'
//       ],
//       defaultViewport: null
//     });
//     console.log('Browser launched successfully');
    
//     const page = await browser.newPage();
//     console.log('New page created');

//     await page.emulateMediaType('screen'); // This is a new, important addition
//     await page.setContent(html, { 
//       waitUntil: ['domcontentloaded', 'networkidle0'] 
//     });
//     console.log('Content set successfully');

//     // Wait specifically for the main container to be visible and rendered
//     await page.waitForSelector('.container', { timeout: 5000 });
    
//     console.log('Generating PDF...');
//     const pdf = await page.pdf({
//       format: 'A4',
//       printBackground: true,
//       margin: {
//         top: '20px',
//         right: '20px',
//         bottom: '20px',
//         left: '20px'
//       }
//     });
//     console.log('PDF generated successfully');

//     const fileName = `resume_${resumeData.personalInfo.name.replace(/\s+/g, '_')}.pdf`;
    
//     res.setHeader('Content-Type', 'application/pdf');
//     res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
//     res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');
    
//     console.log('Sending PDF response');
//     return res.send(pdf);
    
//   } catch (error) {
//     console.error('PDF Generation Error:', error);
//     return res.status(500).json({ 
//       error: 'Failed to generate PDF',
//       details: error.message,
//     });
//   } finally {
//     if (browser) {
//       try {
//         await browser.close();
//         console.log('Browser closed successfully');
//       } catch (e) {
//         console.error('Browser close error:', e);
//       }
//     }
//   }
// });

// app.post('/api/generate-resume', async (req, res) => {
//   let browser;
//   try {
//     console.log('Received request to generate resume');
//     const { resumeData, template = 'modern' } = req.body;
    
//     if (!resumeData?.personalInfo?.name) {
//       console.error('Invalid data received:', { personalInfo: resumeData?.personalInfo });
//       return res.status(400).json({ 
//         error: 'Invalid resume data provided',
//         requiredFields: ['personalInfo.name', 'personalInfo.email']
//       });
//     }

//     console.log('Generating HTML...');
//     const html = generateResumeHTML(resumeData, template);
//     console.log('HTML generated successfully');
    
//     console.log('Launching browser...');
//     browser = await puppeteer.launch({
//       headless: 'new',
//       executablePath: puppeteer.executablePath(),
//       args: [
//         '--no-sandbox',
//         '--disable-setuid-sandbox',
//         '--disable-dev-shm-usage',
//         '--disable-accelerated-2d-canvas',
//         '--disable-gpu'
//       ],
//       defaultViewport: { // Set a default viewport for consistent rendering
//         width: 800,
//         height: 1120
//       }
//     });
//     console.log('Browser launched successfully');
    
//     const page = await browser.newPage();
//     console.log('New page created');

//     await page.setContent(html, { 
//       waitUntil: 'networkidle0' 
//     });
//     console.log('Content set successfully');
    
//     // Add a final delay to ensure all content is fully rendered
//     await new Promise(resolve => setTimeout(resolve, 500));
    
//     console.log('Generating PDF...');
//     const pdf = await page.pdf({
//       format: 'A4',
//       printBackground: true,
//       margin: {
//         top: '20px',
//         right: '20px',
//         bottom: '20px',
//         left: '20px'
//       }
//     });
//     console.log('PDF generated successfully');

//     const fileName = `resume_${resumeData.personalInfo.name.replace(/\s+/g, '_')}.pdf`;
    
//     res.setHeader('Content-Type', 'application/pdf');
//     res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
//     res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');
    
//     console.log('Sending PDF response');
//     return res.send(pdf);
    
//   } catch (error) {
//     console.error('PDF Generation Error:', error);
//     return res.status(500).json({ 
//       error: 'Failed to generate PDF',
//       details: error.message,
//     });
//   } finally {
//     if (browser) {
//       try {
//         await browser.close();
//         console.log('Browser closed successfully');
//       } catch (e) {
//         console.error('Browser close error:', e);
//       }
//     }
//   }
// });

app.post('/api/generate-resume', async (req, res) => {
  let browser;
  try {
    console.log('Received request to generate resume');
    const { resumeData, template = 'modern' } = req.body;
    
    if (!resumeData?.personalInfo?.name) {
      console.error('Invalid data received:', { personalInfo: resumeData?.personalInfo });
      return res.status(400).json({ 
        error: 'Invalid resume data provided',
        requiredFields: ['personalInfo.name', 'personalInfo.email']
      });
    }

    console.log('Generating HTML...');
    const html = generateResumeHTML(resumeData, template);
    console.log('HTML generated successfully');
    
    console.log('Launching browser...');
    browser = await puppeteer.launch({
      headless: 'new',
      executablePath: puppeteer.executablePath(),
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--disable-gpu'
      ],
      defaultViewport: { // Set a default viewport for consistent rendering
        width: 800,
        height: 1120
      }
    });
    console.log('Browser launched successfully');
    
    const page = await browser.newPage();
    console.log('New page created');

    await page.setContent(html, { 
      waitUntil: 'networkidle0' 
    });
    console.log('Content set successfully');
    
    // Add a final delay to ensure all content is fully rendered
    await new Promise(resolve => setTimeout(resolve, 1000)); // Increased delay to 1 second
    
    console.log('Generating PDF...');
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20px',
        right: '20px',
        bottom: '20px',
        left: '20px'
      }
    });
    console.log('PDF generated successfully');

    const fileName = `resume_${resumeData.personalInfo.name.replace(/\s+/g, '_')}.pdf`;
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');
    
    console.log('Sending PDF response');
    return res.send(pdf);
    
  } catch (error) {
    console.error('PDF Generation Error:', error);
    return res.status(500).json({ 
      error: 'Failed to generate PDF',
      details: error.message,
    });
  } finally {
    if (browser) {
      try {
        await browser.close();
        console.log('Browser closed successfully');
      } catch (e) {
        console.error('Browser close error:', e);
      }
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});