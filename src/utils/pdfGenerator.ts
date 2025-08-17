import jsPDF from 'jspdf';
import { ResumeData } from '../types/resume';
//import { loadResumeData } from './localStorage';

export const generatePDF = (data: ResumeData, template: string = 'modern'): void => {
  try{
    console.log('1',JSON.parse(JSON.stringify(data)));
  const pdf = new jsPDF();
  console.log('inst sucess');
  const pageWidth = pdf.internal.pageSize.width;
  const pageHeight = pdf.internal.pageSize.height;
  let currentY = 20;
  
  // Colors
  const primaryColor = '#3b82f6'; // Blue
  const textColor = '#334155'; // Slate-700
  const lightGray = '#94a3b8'; // Slate-400
  
  // Helper functions
  const addSection = (title: string): void => {
    currentY += 10;
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(primaryColor);
    pdf.text(title.toUpperCase(), 20, currentY);
    currentY += 2;
    pdf.setDrawColor(primaryColor);
    pdf.line(20, currentY, pageWidth - 20, currentY);
    currentY += 10;
  };
  
  const addText = (text: string, x: number = 20, fontSize: number = 10, style: string = 'normal'): void => {
    if (currentY > pageHeight - 20) {
      pdf.addPage();
      currentY = 20;
    }
    pdf.setFontSize(fontSize);
    pdf.setFont('helvetica', style);
    pdf.setTextColor(textColor);
    
    const lines = pdf.splitTextToSize(text, pageWidth - x - 20);
    pdf.text(lines, x, currentY);
    currentY += lines.length * (fontSize * 0.4) + 5;
  };
  
  const addBulletPoint = (text: string, indent: number = 25): void => {
    pdf.setTextColor(textColor);
    pdf.circle(indent - 5, currentY - 2, 1, 'F');
    addText(text, indent, 10);
  };
  
  // Header
  pdf.setFontSize(24);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(primaryColor);
  pdf.text(data.personalInfo.fullName, 20, currentY);
  currentY += 10;
  
  // Contact info
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(textColor);
  const contactInfo = [
    data.personalInfo.email,
    data.personalInfo.phone,
    data.personalInfo.address,
    data.personalInfo.linkedin,
    data.personalInfo.website
  ].filter(Boolean).join(' • ');
  
  const contactLines = pdf.splitTextToSize(contactInfo, pageWidth - 40);
  pdf.text(contactLines, 20, currentY);
  currentY += contactLines.length * 4 + 10;
  
  // Profile Summary
  if (data.profileSummary) {
    addSection('Professional Summary');
    addText(data.profileSummary);
  }
  
  // Work Experience
  if (data.workExperience.length > 0) {
    addSection('Work Experience');
    data.workExperience.forEach((exp) => {
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(textColor);
      pdf.text(`${exp.position} at ${exp.company}`, 20, currentY);
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(lightGray);
      const dateText = exp.current ? `${exp.startDate} - Present` : `${exp.startDate} - ${exp.endDate}`;
      pdf.text(`${exp.location} • ${dateText}`, 20, currentY + 6);
      currentY += 15;
      
      if (exp.description) {
        const descriptions = exp.description.split('\n').filter(desc => desc.trim());
        descriptions.forEach(desc => {
          addBulletPoint(desc.trim());
        });
      }
      currentY += 5;
    });
  }
  
  // Education
  if (data.education.length > 0) {
    addSection('Education');
    data.education.forEach((edu) => {
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(textColor);
      pdf.text(`${edu.degree}`, 20, currentY);
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`${edu.institution} • ${edu.startDate} - ${edu.endDate}`, 20, currentY + 6);
      if (edu.gpa) {
        pdf.text(`GPA: ${edu.gpa}`, 20, currentY + 12);
        currentY += 18;
      } else {
        currentY += 12;
      }
      
      if (edu.description) {
        addText(edu.description, 25, 9);
      }
      currentY += 5;
    });
  }
  
  // Skills
  if (data.skills.length > 0) {
    addSection('Skills');
    const skillsText = data.skills.join(' • ');
    addText(skillsText);
  }
  
  // Projects
  if (data.projects.length > 0) {
    addSection('Projects');
    data.projects.forEach((project) => {
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(textColor);
      pdf.text(project.name, 20, currentY);
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(lightGray);
      pdf.text(`${project.startDate} - ${project.endDate}`, 20, currentY + 6);
      currentY += 15;
      
      addText(project.description, 25, 9);
      addText(`Technologies: ${project.technologies}`, 25, 9, 'italic');
      if (project.link) {
        pdf.setTextColor(primaryColor);
        pdf.text(`Link: ${project.link}`, 25, currentY);
        currentY += 8;
      }
      currentY += 5;
    });
  }
  
  // Certifications
  if (data.certifications.length > 0) {
    addSection('Certifications');
    data.certifications.forEach((cert) => {
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(textColor);
      pdf.text(`${cert.name} - ${cert.issuer}`, 20, currentY);
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(lightGray);
      pdf.text(cert.date, 20, currentY + 6);
      currentY += 12;
      
      if (cert.link) {
        pdf.setTextColor(primaryColor);
        pdf.text(`Credential: ${cert.link}`, 25, currentY);
        currentY += 8;
      }
      currentY += 5;
    });
  }
  
  // Save the PDF
  const fileName = `resume_${data.personalInfo.fullName.replace(/\s+/g, '_')}.pdf`;
  pdf.save(fileName);
  console.log("generated");
}catch(error){
console.error('error',error);
console.error('Error occurred with data:', JSON.parse(JSON.stringify(data)));
    throw error;
}
};

// import { jsPDF } from 'jspdf';
// import { ResumeData } from '../types/resume';

// export const generatePDF = (data: ResumeData): Promise<void> => {
//   return new Promise((resolve, reject) => {
//     try {
//       // Validate minimum required data
//       if (!data.personalInfo.fullName?.trim()) {
//         throw new Error('Full name is required to generate resume');
//       }

//       const pdf = new jsPDF();
//       const pageWidth = pdf.internal.pageSize.width;
//       const margin = 20;
//       let currentY = margin;

//       // Colors
//       const colors = {
//         primary: '#3b82f6',     // blue-500
//         text: '#334155',        // slate-700
//         lightGray: '#94a3b8',   // slate-400
//         darkGray: '#64748b'     // slate-500
//       };

//       // Font setup with fallback
//       try {
//         pdf.setFont('helvetica');
//       } catch {
//         pdf.setFont('courier');
//         console.warn('Helvetica font not available, using courier');
//       }

//       // Helper functions
//       const addSection = (title: string): void => {
//         currentY += 10;
//         if (currentY > pdf.internal.pageSize.height - margin) {
//           pdf.addPage();
//           currentY = margin;
//         }
        
//         pdf.setFontSize(14);
//         pdf.setFont(null, 'bold');
//         pdf.setTextColor(colors.primary);
//         pdf.text(title.toUpperCase(), margin, currentY);
        
//         currentY += 2;
//         pdf.setDrawColor(colors.primary);
//         pdf.line(margin, currentY, pageWidth - margin, currentY);
//         currentY += 10;
//       };

//       const addText = (
//         text: string, 
//         x = margin, 
//         fontSize = 10, 
//         style: 'normal' | 'bold' | 'italic' = 'normal',
//         maxWidth = pageWidth - margin * 2
//       ): void => {
//         if (currentY > pdf.internal.pageSize.height - margin) {
//           pdf.addPage();
//           currentY = margin;
//         }
        
//         pdf.setFontSize(fontSize);
//         pdf.setFont(null, style);
//         pdf.setTextColor(colors.text);
        
//         const lines = pdf.splitTextToSize(text, maxWidth);
//         pdf.text(lines, x, currentY);
//         currentY += lines.length * (fontSize * 0.4) + 5;
//       };

//       const addBulletItem = (text: string, indent = margin + 10): void => {
//         pdf.setFillColor(colors.text);
//         pdf.circle(indent - 5, currentY + 3, 1.5, 'F');
//         addText(text, indent);
//       };

//       // Header Section
//       pdf.setFontSize(24);
//       pdf.setFont(null, 'bold');
//       pdf.setTextColor(colors.primary);
//       pdf.text(data.personalInfo.fullName, margin, currentY);
//       currentY += 12;

//       // Contact Information
//       const contactItems = [
//         data.personalInfo.email,
//         data.personalInfo.phone,
//         data.personalInfo.address,
//         data.personalInfo.linkedin ? `linkedin.com/in/${data.personalInfo.linkedin}` : '',
//         data.personalInfo.website
//       ].filter(Boolean);

//       if (contactItems.length > 0) {
//         pdf.setFontSize(10);
//         pdf.setFont(undefined, 'normal');
//         pdf.setTextColor(colors.text);
        
//         const contactText = contactItems.join(' • ');
//         addText(contactText, margin, 10, 'normal', pageWidth - margin * 2);
//         currentY += 10;
//       }

//       // Profile Summary
//       if (data.profileSummary?.trim()) {
//         addSection('Professional Summary');
//         addText(data.profileSummary);
//       }

//       // Work Experience
//       if (data.workExperience?.length > 0) {
//         addSection('Work Experience');
        
//         data.workExperience.forEach(exp => {
//           if (!exp.position && !exp.company) return;

//           // Position and Company
//           pdf.setFontSize(12);
//           pdf.setFont(undefined, 'bold');
//           pdf.setTextColor(colors.text);
//           pdf.text(`${exp.position}`, margin, currentY);
          
//           pdf.setFont(undefined, 'normal');
//           pdf.text(`at ${exp.company}`, margin + pdf.getTextWidth(exp.position + ' '), currentY);
//           currentY += 6;

//           // Dates and Location
//           pdf.setFontSize(10);
//           pdf.setTextColor(colors.darkGray);
//           const dateText = exp.current ? 
//             `${exp.startDate} - Present` : 
//             `${exp.startDate} - ${exp.endDate}`;
//           pdf.text(`${exp.location} • ${dateText}`, margin, currentY);
//           currentY += 10;

//           // Description (bullet points)
//           if (exp.description?.trim()) {
//             exp.description.split('\n')
//               .filter(line => line.trim())
//               .forEach(line => {
//                 addBulletItem(line.trim());
//               });
//             currentY += 5;
//           }
//         });
//       }

//       // Education
//       if (data.education?.length > 0) {
//         addSection('Education');
        
//         data.education.forEach(edu => {
//           if (!edu.degree && !edu.institution) return;

//           // Degree
//           pdf.setFontSize(12);
//           pdf.setFont(undefined, 'bold');
//           pdf.setTextColor(colors.text);
//           pdf.text(edu.degree, margin, currentY);
//           currentY += 6;

//           // Institution and Dates
//           pdf.setFontSize(10);
//           pdf.setFont(undefined, 'normal');
//           pdf.setTextColor(colors.darkGray);
//           pdf.text(`${edu.institution} • ${edu.startDate} - ${edu.endDate}`, margin, currentY);
//           currentY += 6;

//           // GPA if exists
//           if (edu.gpa) {
//             pdf.text(`GPA: ${edu.gpa}`, margin, currentY);
//             currentY += 6;
//           }

//           // Description
//           if (edu.description?.trim()) {
//             addText(edu.description, margin + 5, 9);
//           }
          
//           currentY += 10;
//         });
//       }

//       // Skills
//       if (data.skills?.length > 0) {
//         addSection('Skills');
//         const skillsText = data.skills
//           .filter(skill => skill.trim())
//           .join(' • ');
        
//         if (skillsText) {
//           addText(skillsText);
//         }
//       }

//       // Projects
//       if (data.projects?.length > 0) {
//         addSection('Projects');
        
//         data.projects.forEach(project => {
//           if (!project.name) return;

//           // Project Name
//           pdf.setFontSize(12);
//           pdf.setFont(undefined, 'bold');
//           pdf.setTextColor(colors.text);
//           pdf.text(project.name, margin, currentY);
//           currentY += 6;

//           // Dates
//           pdf.setFontSize(10);
//           pdf.setFont(undefined, 'normal');
//           pdf.setTextColor(colors.darkGray);
//           pdf.text(`${project.startDate} - ${project.endDate}`, margin, currentY);
//           currentY += 10;

//           // Description
//           if (project.description?.trim()) {
//             addText(project.description, margin + 5, 10);
//           }

//           // Technologies
//           if (project.technologies?.trim()) {
//             pdf.setFont(undefined, 'italic');
//             addText(`Technologies: ${project.technologies}`, margin + 5, 10);
//           }

//           // Link
//           if (project.link?.trim()) {
//             pdf.setTextColor(colors.primary);
//             addText(`View Project: ${project.link}`, margin + 5, 10);
//           }
          
//           currentY += 10;
//         });
//       }

//       // Certifications
//       if (data.certifications?.length > 0) {
//         addSection('Certifications');
        
//         data.certifications.forEach(cert => {
//           if (!cert.name) return;

//           // Certification Name
//           pdf.setFontSize(12);
//           pdf.setFont(undefined, 'bold');
//           pdf.setTextColor(colors.text);
//           pdf.text(cert.name, margin, currentY);
//           currentY += 6;

//           // Issuer and Date
//           pdf.setFontSize(10);
//           pdf.setFont(undefined, 'normal');
//           pdf.setTextColor(colors.darkGray);
//           pdf.text(`${cert.issuer} • ${cert.date}`, margin, currentY);
//           currentY += 10;

//           // Link
//           if (cert.link?.trim()) {
//             pdf.setTextColor(colors.primary);
//             addText(`View Credential: ${cert.link}`, margin + 5, 10);
//           }
          
//           currentY += 10;
//         });
//       }

//       // Save PDF
//       const fileName = `resume_${data.personalInfo.fullName.replace(/\s+/g, '_')}.pdf`;
//       pdf.save(fileName);
//       resolve();
//     } catch (error) {
//       console.error('PDF Generation Error:', error);
//       reject(new Error(`Failed to generate PDF: ${error.message}`));
//     }
//   });
// };