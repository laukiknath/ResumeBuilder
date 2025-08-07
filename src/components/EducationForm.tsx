import React from 'react';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';
import { Education } from '../types/resume';

interface EducationFormProps {
  data: Education[];
  onChange: (data: Education[]) => void;
}

export const EducationForm: React.FC<EducationFormProps> = ({ data, onChange }) => {
  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      degree: '',
      institution: '',
      startDate: '',
      endDate: '',
      gpa: '',
      description: '',
    };
    onChange([...data, newEducation]);
  };

  const removeEducation = (id: string) => {
    onChange(data.filter(edu => edu.id !== id));
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange(data.map(edu => 
      edu.id === id ? { ...edu, [field]: value } : edu
    ));
  };

  const inputClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Education</h2>
        <p className="text-gray-600">Add your educational background and qualifications</p>
      </div>

      {data.map((education, index) => (
        <div key={education.id} className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-800 flex items-center">
              <GraduationCap className="w-5 h-5 mr-2" />
              Education {index + 1}
            </h3>
            {data.length > 1 && (
              <button
                type="button"
                onClick={() => removeEducation(education.id)}
                className="text-red-500 hover:text-red-700 p-1 transition-colors duration-200"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Degree/Certificate *</label>
              <input
                type="text"
                value={education.degree}
                onChange={(e) => updateEducation(education.id, 'degree', e.target.value)}
                className={inputClass}
                placeholder="Bachelor of Science in Computer Science"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Institution *</label>
              <input
                type="text"
                value={education.institution}
                onChange={(e) => updateEducation(education.id, 'institution', e.target.value)}
                className={inputClass}
                placeholder="University of Technology"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Start Date *</label>
              <input
                type="text"
                value={education.startDate}
                onChange={(e) => updateEducation(education.id, 'startDate', e.target.value)}
                className={inputClass}
                placeholder="Sep 2018"
                required
              />
            </div>

            <div>
              <label className={labelClass}>End Date *</label>
              <input
                type="text"
                value={education.endDate}
                onChange={(e) => updateEducation(education.id, 'endDate', e.target.value)}
                className={inputClass}
                placeholder="May 2022"
                required
              />
            </div>

            <div>
              <label className={labelClass}>GPA (Optional)</label>
              <input
                type="text"
                value={education.gpa || ''}
                onChange={(e) => updateEducation(education.id, 'gpa', e.target.value)}
                className={inputClass}
                placeholder="3.8/4.0"
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Description (Optional)</label>
              <textarea
                value={education.description || ''}
                onChange={(e) => updateEducation(education.id, 'description', e.target.value)}
                className={`${inputClass} resize-none`}
                rows={3}
                placeholder="Relevant coursework, honors, activities..."
              />
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addEducation}
        className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-all duration-200 flex items-center justify-center"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Another Education
      </button>
    </div>
  );
};