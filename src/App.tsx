import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Save, FileText, RotateCcw } from 'lucide-react';
import { FormStep, ResumeData } from './types/resume';
import { FormStep as FormStepComponent } from './components/FormStep';
import { PersonalInfoForm } from './components/PersonalInfoForm';
import { ProfileSummaryForm } from './components/ProfileSummaryForm';
import { EducationForm } from './components/EducationForm';
import { WorkExperienceForm } from './components/WorkExperienceForm';
import { SkillsForm } from './components/SkillsForm';
import { ProjectsForm } from './components/ProjectsForm';
import { CertificationsForm } from './components/CertificationsForm';
import { ResumePreview } from './components/ResumePreview';
import { initialResumeData } from './data/initialData';
import { saveResumeData, loadResumeData, clearResumeData, saveToHistory } from './utils/localStorage';

const steps: { key: FormStep; title: string }[] = [
  { key: 'personal', title: 'Personal Info' },
  { key: 'summary', title: 'Summary' },
  { key: 'education', title: 'Education' },
  { key: 'experience', title: 'Experience' },
  { key: 'skills', title: 'Skills' },
  { key: 'projects', title: 'Projects' },
  { key: 'certifications', title: 'Certifications' },
  { key: 'preview', title: 'Preview' },
];

function App() {
  const [currentStep, setCurrentStep] = useState<FormStep>('personal');
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedData = loadResumeData();
    if (savedData) {
      setResumeData(savedData);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      saveResumeData(resumeData);
    }
  }, [resumeData, isLoading]);

  const getCurrentStepIndex = () => steps.findIndex(step => step.key === currentStep);

  const goToNextStep = () => {
    const currentIndex = getCurrentStepIndex();
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].key);
    }
  };

  const goToPreviousStep = () => {
    const currentIndex = getCurrentStepIndex();
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].key);
    }
  };

  const handleSaveToHistory = () => {
    saveToHistory(resumeData);
    alert('Resume saved to history!');
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      setResumeData(initialResumeData);
      clearResumeData();
      setCurrentStep('personal');
    }
  };

  const isStepCompleted = (step: FormStep): boolean => {
    switch (step) {
      case 'personal':
        return !!(resumeData.personalInfo.fullName && 
                 resumeData.personalInfo.email && 
                 resumeData.personalInfo.phone && 
                 resumeData.personalInfo.address);
      case 'summary':
        return !!resumeData.profileSummary.trim();
      case 'education':
        return resumeData.education.some(edu => edu.degree && edu.institution);
      case 'experience':
        return resumeData.workExperience.some(exp => exp.position && exp.company);
      case 'skills':
        return resumeData.skills.length > 0;
      case 'projects':
        return resumeData.projects.some(proj => proj.name && proj.description);
      case 'certifications':
        return resumeData.certifications.some(cert => cert.name && cert.issuer);
      case 'preview':
        return true;
      default:
        return false;
    }
  };

  const renderCurrentForm = () => {
    switch (currentStep) {
      case 'personal':
        return (
          <PersonalInfoForm
            data={resumeData.personalInfo}
            onChange={(data) => setResumeData(prev => ({ ...prev, personalInfo: data }))}
          />
        );
      case 'summary':
        return (
          <ProfileSummaryForm
            data={resumeData.profileSummary}
            onChange={(data) => setResumeData(prev => ({ ...prev, profileSummary: data }))}
          />
        );
      case 'education':
        return (
          <EducationForm
            data={resumeData.education}
            onChange={(data) => setResumeData(prev => ({ ...prev, education: data }))}
          />
        );
      case 'experience':
        return (
          <WorkExperienceForm
            data={resumeData.workExperience}
            onChange={(data) => setResumeData(prev => ({ ...prev, workExperience: data }))}
          />
        );
      case 'skills':
        return (
          <SkillsForm
            data={resumeData.skills}
            onChange={(data) => setResumeData(prev => ({ ...prev, skills: data }))}
          />
        );
      case 'projects':
        return (
          <ProjectsForm
            data={resumeData.projects}
            onChange={(data) => setResumeData(prev => ({ ...prev, projects: data }))}
          />
        );
      case 'certifications':
        return (
          <CertificationsForm
            data={resumeData.certifications}
            onChange={(data) => setResumeData(prev => ({ ...prev, certifications: data }))}
          />
        );
      case 'preview':
        return <ResumePreview data={resumeData} />;
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Resume Builder...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <FileText className="w-8 h-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">Resume Builder</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleSaveToHistory}
                className="flex items-center px-4 py-2 text-sm bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition-colors duration-200"
              >
                <Save className="w-4 h-4 mr-1" />
                Save to History
              </button>
              <button
                onClick={handleClearData}
                className="flex items-center px-4 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors duration-200"
              >
                <RotateCcw className="w-4 h-4 mr-1" />
                Clear All
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Progress</h2>
              <div className="space-y-4">
                {steps.map((step) => (
                  <FormStepComponent
                    key={step.key}
                    step={step.key}
                    currentStep={currentStep}
                    title={step.title}
                    isCompleted={isStepCompleted(step.key)}
                    onClick={() => setCurrentStep(step.key)}
                  />
                ))}
              </div>
              
              {/* Progress Bar */}
              <div className="mt-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progress</span>
                  <span>{Math.round(((getCurrentStepIndex() + 1) / steps.length) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((getCurrentStepIndex() + 1) / steps.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
              {renderCurrentForm()}
              
              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={goToPreviousStep}
                  disabled={getCurrentStepIndex() === 0}
                  className="flex items-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous
                </button>
                
                <button
                  onClick={goToNextStep}
                  disabled={getCurrentStepIndex() === steps.length - 1}
                  className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;