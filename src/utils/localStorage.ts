import { ResumeData } from '../types/resume';

const STORAGE_KEY = 'resume-builder-data';
const HISTORY_KEY = 'resume-builder-history';

export const saveResumeData = (data: ResumeData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save resume data:', error);
  }
};

export const loadResumeData = (): ResumeData | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to load resume data:', error);
    return null;
  }
};

export const saveToHistory = (data: ResumeData): void => {
  try {
    const history = getResumeHistory();
    const newEntry = {
      ...data,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    
    const updatedHistory = [newEntry, ...history.slice(0, 9)]; // Keep last 10
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Failed to save to history:', error);
  }
};

export const getResumeHistory = (): any[] => {
  try {
    const history = localStorage.getItem(HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error('Failed to load history:', error);
    return [];
  }
};

export const clearResumeData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear resume data:', error);
  }
};