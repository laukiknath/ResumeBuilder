# Smart Resume Builder

A beautiful, full-stack Resume Builder Web Application built with React.js frontend and Node.js backend. Create professional resumes with multiple templates and download them as PDF files.

## 🚀 Features

### Frontend (React.js)
- **Modern UI/UX**: Beautiful Material-UI design with smooth animations
- **Multi-step Form**: Intuitive step-by-step resume creation process
- **Template Selection**: Choose from 3 professional resume templates
- **Form Validation**: Real-time validation and error handling
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Local Storage**: Save resume data and history locally
- **Smooth Animations**: Framer Motion animations for enhanced UX

### Backend (Node.js + Express)
- **PDF Generation**: High-quality PDF generation using Puppeteer
- **Template Engine**: Dynamic HTML generation for different templates
- **RESTful API**: Clean API endpoints for resume generation
- **Error Handling**: Comprehensive error handling and validation

### Resume Sections
- Personal Information (Name, Email, Phone, Address, LinkedIn, Website)
- Education (Degree, Institution, Dates, GPA, Description)
- Work Experience (Position, Company, Location, Dates, Description)
- Skills (Technical and professional skills)
- Projects (Name, Description, Technologies, Links, Dates)
- Certifications (Name, Issuer, Date, Credential Links)
- Professional Summary

## 🛠️ Technology Stack

### Frontend
- **React.js** (JavaScript)
- **React Router DOM** for navigation
- **Material-UI (MUI)** for styling and components
- **Framer Motion** for animations
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **Puppeteer** for PDF generation
- **CORS** for cross-origin requests

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd resume-builder-fullstack
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Application
```bash
# Start both frontend and backend concurrently
npm run dev

# Or start them separately:
# Backend (runs on http://localhost:5000)
npm run server

# Frontend (runs on http://localhost:3000)
npm run client
```

### 4. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🎯 How to Use

1. **Login**: Enter any email and password to access the application
2. **Home Page**: Choose between "Choose Resume Template" or "Create Resume"
3. **Template Selection**: Select from 3 professional templates (Modern, Classic, Creative)
4. **Resume Creation**: Fill out the 7-step form:
   - Personal Information
   - Education
   - Work Experience (Optional)
   - Skills
   - Projects (Optional)
   - Certifications (Optional)
   - Professional Summary
5. **Generate PDF**: Click "Generate Resume" to download your professional PDF resume

## 📁 Project Structure

```
resume-builder-fullstack/
├── server/
│   └── index.js              # Express server with PDF generation
├── src/
│   ├── components/           # React form components
│   │   ├── PersonalInfoForm.jsx
│   │   ├── EducationForm.jsx
│   │   ├── WorkExperienceForm.jsx
│   │   ├── SkillsForm.jsx
│   │   ├── ProjectsForm.jsx
│   │   ├── CertificationsForm.jsx
│   │   └── ProfileSummaryForm.jsx
│   ├── pages/               # Main application pages
│   │   ├── LoginPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── TemplatesPage.jsx
│   │   └── CreateResumePage.jsx
│   ├── App.jsx              # Main application component
│   └── main.jsx             # Application entry point
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Resume Templates

### 1. Modern Professional
- Clean and contemporary design
- Blue color scheme
- Perfect for tech and business professionals

### 2. Classic Traditional
- Traditional layout with elegant typography
- Neutral colors
- Ideal for conservative industries

### 3. Creative Designer
- Bold and colorful design
- Gradient headers
- Great for creative professionals

## 🔧 API Endpoints

### GET /api/templates
Returns available resume templates

### POST /api/generate-resume
Generates and returns PDF resume
- **Body**: `{ resumeData, template }`
- **Response**: PDF file download

## ✨ Key Features in Detail

### Multi-Step Form with Validation
- Step-by-step navigation with progress indicator
- Real-time form validation
- Required field checking
- Smooth transitions between steps

### PDF Generation
- Server-side PDF generation using Puppeteer
- Professional formatting and styling
- Template-based rendering
- Automatic file naming

### Local Storage Integration
- Auto-save form data
- Resume history (last 10 resumes)
- Template selection persistence

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interfaces
- Consistent experience across devices

## 🎯 Performance Optimizations

- Lazy loading of components
- Optimized bundle size
- Efficient re-renders
- Fast PDF generation
- Minimal API calls

## 🔮 Future Enhancements

- User authentication and database storage
- More resume templates
- Export to other formats (Word, etc.)
- Resume analytics and tips
- Social media integration
- Collaborative editing

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Troubleshooting

### Common Issues

1. **Puppeteer Installation Issues**
   ```bash
   npm install puppeteer --unsafe-perm=true
   ```

2. **Port Already in Use**
   - Change ports in package.json scripts
   - Kill existing processes: `lsof -ti:5000 | xargs kill -9`

3. **CORS Issues**
   - Ensure backend is running on port 5000
   - Check CORS configuration in server/index.js

## 📞 Support

If you encounter any issues or have questions, please open an issue in the repository.

---

Built with ❤️ using React.js, Node.js, Material-UI, and Puppeteer