import React from 'react';
import { Briefcase, Plus, Trash2 } from 'lucide-react';
import { WorkExperience } from '../types/resume';

interface WorkExperienceFormProps {
  data: WorkExperience[];
  onChange: (data: WorkExperience[]) => void;
}

export const WorkExperienceForm: React.FC<WorkExperienceFormProps> = ({ data, onChange }) => {
  const addExperience = () => {
    const newExperience: WorkExperience = {
      id: Date.now().toString(),
      position: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    onChange([...data, newExperience]);
  };

  const removeExperience = (id: string) => {
    onChange(data.filter(exp => exp.id !== id));
  };

  const updateExperience = (id: string, field: keyof WorkExperience, value: string | boolean) => {
    onChange(data.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  const inputClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Work Experience</h2>
        <p className="text-gray-600">Detail your professional experience and achievements</p>
      </div>

      {data.map((experience, index) => (
        <div key={experience.id} className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-800 flex items-center">
              <Briefcase className="w-5 h-5 mr-2" />
              Experience {index + 1}
            </h3>
            {data.length > 1 && (
              <button
                type="button"
                onClick={() => removeExperience(experience.id)}
                className="text-red-500 hover:text-red-700 p-1 transition-colors duration-200"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Job Title *</label>
              <input
                type="text"
                value={experience.position}
                onChange={(e) => updateExperience(experience.id, 'position', e.target.value)}
                className={inputClass}
                placeholder="Senior Software Engineer"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Company *</label>
              <input
                type="text"
                value={experience.company}
                onChange={(e) => updateExperience(experience.id, 'company', e.target.value)}
                className={inputClass}
                placeholder="Tech Solutions Inc."
                required
              />
            </div>

            <div>
              <label className={labelClass}>Location *</label>
              <input
                type="text"
                value={experience.location}
                onChange={(e) => updateExperience(experience.id, 'location', e.target.value)}
                className={inputClass}
                placeholder="San Francisco, CA"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Start Date *</label>
              <input
                type="text"
                value={experience.startDate}
                onChange={(e) => updateExperience(experience.id, 'startDate', e.target.value)}
                className={inputClass}
                placeholder="Jan 2022"
                required
              />
            </div>

            <div>
              <label className="flex items-center space-x-2 mb-2">
                <input
                  type="checkbox"
                  checked={experience.current}
                  onChange={(e) => updateExperience(experience.id, 'current', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">I currently work here</span>
              </label>
              {!experience.current && (
                <>
                  <label className={labelClass}>End Date *</label>
                  <input
                    type="text"
                    value={experience.endDate}
                    onChange={(e) => updateExperience(experience.id, 'endDate', e.target.value)}
                    className={inputClass}
                    placeholder="Dec 2023"
                    required={!experience.current}
                  />
                </>
              )}
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Job Description *</label>
              <textarea
                value={experience.description}
                onChange={(e) => updateExperience(experience.id, 'description', e.target.value)}
                className={`${inputClass} resize-none`}
                rows={5}
                placeholder="• Led a team of 5 developers in building scalable web applications&#10;• Improved system performance by 40% through code optimization&#10;• Implemented CI/CD pipelines reducing deployment time by 60%"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Tip: Use bullet points (•) to list your key achievements and responsibilities
              </p>
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addExperience}
        className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-all duration-200 flex items-center justify-center"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Another Experience
      </button>
    </div>
  );
};