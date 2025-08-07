import React from 'react';
import { Folder, Plus, Trash2 } from 'lucide-react';
import { Project } from '../types/resume';

interface ProjectsFormProps {
  data: Project[];
  onChange: (data: Project[]) => void;
}

export const ProjectsForm: React.FC<ProjectsFormProps> = ({ data, onChange }) => {
  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: '',
      description: '',
      technologies: '',
      link: '',
      startDate: '',
      endDate: '',
    };
    onChange([...data, newProject]);
  };

  const removeProject = (id: string) => {
    onChange(data.filter(project => project.id !== id));
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    onChange(data.map(project => 
      project.id === id ? { ...project, [field]: value } : project
    ));
  };

  const inputClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Projects</h2>
        <p className="text-gray-600">Showcase your notable projects and achievements</p>
      </div>

      {data.map((project, index) => (
        <div key={project.id} className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-800 flex items-center">
              <Folder className="w-5 h-5 mr-2" />
              Project {index + 1}
            </h3>
            {data.length > 1 && (
              <button
                type="button"
                onClick={() => removeProject(project.id)}
                className="text-red-500 hover:text-red-700 p-1 transition-colors duration-200"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Project Name *</label>
              <input
                type="text"
                value={project.name}
                onChange={(e) => updateProject(project.id, 'name', e.target.value)}
                className={inputClass}
                placeholder="E-commerce Web Application"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Technologies Used *</label>
              <input
                type="text"
                value={project.technologies}
                onChange={(e) => updateProject(project.id, 'technologies', e.target.value)}
                className={inputClass}
                placeholder="React, Node.js, MongoDB, AWS"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Start Date *</label>
              <input
                type="text"
                value={project.startDate}
                onChange={(e) => updateProject(project.id, 'startDate', e.target.value)}
                className={inputClass}
                placeholder="Jan 2023"
                required
              />
            </div>

            <div>
              <label className={labelClass}>End Date *</label>
              <input
                type="text"
                value={project.endDate}
                onChange={(e) => updateProject(project.id, 'endDate', e.target.value)}
                className={inputClass}
                placeholder="Mar 2023"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Project Link (Optional)</label>
              <input
                type="url"
                value={project.link || ''}
                onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                className={inputClass}
                placeholder="https://github.com/username/project or https://project-demo.com"
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Project Description *</label>
              <textarea
                value={project.description}
                onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                className={`${inputClass} resize-none`}
                rows={4}
                placeholder="Developed a full-stack e-commerce application with user authentication, shopping cart functionality, and payment integration. Implemented responsive design and optimized for performance."
                required
              />
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addProject}
        className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-all duration-200 flex items-center justify-center"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Another Project
      </button>
    </div>
  );
};