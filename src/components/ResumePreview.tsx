import React from 'react';
import { Download, FileText, Eye } from 'lucide-react';
import { ResumeData } from '../types/resume';
import { generatePDF } from '../utils/pdfGenerator';

interface ResumePreviewProps {
  data: ResumeData;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data }) => {
  const handleDownloadPDF = () => {
    generatePDF(data);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Resume Preview</h2>
        <p className="text-gray-600">Review your resume and download as PDF</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
        {/* Header */}
        <div className="text-center border-b border-gray-200 pb-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{data.personalInfo.fullName}</h1>
          <div className="text-gray-600 space-y-1">
            <p>{data.personalInfo.email} • {data.personalInfo.phone}</p>
            <p>{data.personalInfo.address}</p>
            {(data.personalInfo.linkedin || data.personalInfo.website) && (
              <p className="space-x-2">
                {data.personalInfo.linkedin && <span>{data.personalInfo.linkedin}</span>}
                {data.personalInfo.linkedin && data.personalInfo.website && <span>•</span>}
                {data.personalInfo.website && <span>{data.personalInfo.website}</span>}
              </p>
            )}
          </div>
        </div>

        {/* Professional Summary */}
        {data.profileSummary && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-2">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-gray-700 leading-relaxed">{data.profileSummary}</p>
          </div>
        )}

        {/* Work Experience */}
        {data.workExperience.length > 0 && data.workExperience[0].position && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-2">
              WORK EXPERIENCE
            </h2>
            <div className="space-y-4">
              {data.workExperience.map((exp) => (
                exp.position && (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-medium text-gray-800">{exp.position}</h3>
                      <span className="text-sm text-gray-600">
                        {exp.current ? `${exp.startDate} - Present` : `${exp.startDate} - ${exp.endDate}`}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">{exp.company} • {exp.location}</p>
                    {exp.description && (
                      <div className="text-gray-700 text-sm leading-relaxed">
                        {exp.description.split('\n').map((line, index) => (
                          <p key={index} className="mb-1">{line}</p>
                        ))}
                      </div>
                    )}
                  </div>
                )
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {data.education.length > 0 && data.education[0].degree && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-2">
              EDUCATION
            </h2>
            <div className="space-y-3">
              {data.education.map((edu) => (
                edu.degree && (
                  <div key={edu.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-gray-800">{edu.degree}</h3>
                        <p className="text-gray-600">
                          {edu.institution}
                          {edu.gpa && ` • GPA: ${edu.gpa}`}
                        </p>
                      </div>
                      <span className="text-sm text-gray-600">{edu.startDate} - {edu.endDate}</span>
                    </div>
                    {edu.description && (
                      <p className="text-gray-700 text-sm mt-1">{edu.description}</p>
                    )}
                  </div>
                )
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {data.skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-2">
              SKILLS
            </h2>
            <p className="text-gray-700">{data.skills.join(' • ')}</p>
          </div>
        )}

        {/* Projects */}
        {data.projects.length > 0 && data.projects[0].name && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-2">
              PROJECTS
            </h2>
            <div className="space-y-4">
              {data.projects.map((project) => (
                project.name && (
                  <div key={project.id}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-medium text-gray-800">{project.name}</h3>
                      <span className="text-sm text-gray-600">{project.startDate} - {project.endDate}</span>
                    </div>
                    <p className="text-gray-700 text-sm mb-1">{project.description}</p>
                    <p className="text-gray-600 text-sm">
                      <span className="font-medium">Technologies:</span> {project.technologies}
                    </p>
                    {project.link && (
                      <p className="text-blue-600 text-sm">{project.link}</p>
                    )}
                  </div>
                )
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {data.certifications.length > 0 && data.certifications[0].name && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-2">
              CERTIFICATIONS
            </h2>
            <div className="space-y-2">
              {data.certifications.map((cert) => (
                cert.name && (
                  <div key={cert.id} className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-800">{cert.name}</h3>
                      <p className="text-gray-600 text-sm">{cert.issuer}</p>
                      {cert.link && (
                        <p className="text-blue-600 text-sm">{cert.link}</p>
                      )}
                    </div>
                    <span className="text-sm text-gray-600">{cert.date}</span>
                  </div>
                )
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-center space-x-4">
        <button
          onClick={handleDownloadPDF}
          className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md"
        >
          <Download className="w-5 h-5 mr-2" />
          Download PDF
        </button>
      </div>
    </div>
  );
};