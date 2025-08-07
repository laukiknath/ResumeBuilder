import { ResumeData } from '../types/resume';

export const initialResumeData: ResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    website: '',
  },
  profileSummary: '',
  education: [{
    id: '1',
    degree: '',
    institution: '',
    startDate: '',
    endDate: '',
    gpa: '',
    description: '',
  }],
  workExperience: [{
    id: '1',
    position: '',
    company: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
  }],
  skills: [],
  projects: [{
    id: '1',
    name: '',
    description: '',
    technologies: '',
    link: '',
    startDate: '',
    endDate: '',
  }],
  certifications: [{
    id: '1',
    name: '',
    issuer: '',
    date: '',
    link: '',
  }],
};