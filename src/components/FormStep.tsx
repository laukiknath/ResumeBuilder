import React from 'react';
import { Check } from 'lucide-react';
import { FormStep as FormStepType } from '../types/resume';

interface FormStepProps {
  step: FormStepType;
  currentStep: FormStepType;
  title: string;
  isCompleted: boolean;
  onClick: () => void;
}

const stepOrder: FormStepType[] = [
  'personal',
  'summary',
  'education',
  'experience',
  'skills',
  'projects',
  'certifications',
  'preview'
];

export const FormStep: React.FC<FormStepProps> = ({
  step,
  currentStep,
  title,
  isCompleted,
  onClick,
}) => {
  const stepIndex = stepOrder.indexOf(step);
  const currentStepIndex = stepOrder.indexOf(currentStep);
  const isActive = step === currentStep;
  const isPast = stepIndex < currentStepIndex;
  const isFuture = stepIndex > currentStepIndex;

  return (
    <div
      className={`flex items-center cursor-pointer transition-all duration-200 ${
        isActive ? 'scale-105' : ''
      }`}
      onClick={onClick}
    >
      <div
        className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200 ${
          isActive || isPast
            ? 'bg-blue-600 border-blue-600 text-white'
            : isFuture
            ? 'border-gray-300 bg-white text-gray-400'
            : 'border-gray-300 bg-white text-gray-600'
        }`}
      >
        {isCompleted ? (
          <Check className="w-4 h-4" />
        ) : (
          <span className="text-xs font-medium">{stepIndex + 1}</span>
        )}
      </div>
      <span
        className={`ml-3 font-medium transition-colors duration-200 ${
          isActive
            ? 'text-blue-600'
            : isPast
            ? 'text-gray-700'
            : 'text-gray-500'
        }`}
      >
        {title}
      </span>
    </div>
  );
};