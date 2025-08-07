import React from 'react';
import { Award, Plus, Trash2 } from 'lucide-react';
import { Certification } from '../types/resume';

interface CertificationsFormProps {
  data: Certification[];
  onChange: (data: Certification[]) => void;
}

export const CertificationsForm: React.FC<CertificationsFormProps> = ({ data, onChange }) => {
  const addCertification = () => {
    const newCertification: Certification = {
      id: Date.now().toString(),
      name: '',
      issuer: '',
      date: '',
      link: '',
    };
    onChange([...data, newCertification]);
  };

  const removeCertification = (id: string) => {
    onChange(data.filter(cert => cert.id !== id));
  };

  const updateCertification = (id: string, field: keyof Certification, value: string) => {
    onChange(data.map(cert => 
      cert.id === id ? { ...cert, [field]: value } : cert
    ));
  };

  const inputClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Certifications</h2>
        <p className="text-gray-600">Add your professional certifications and credentials</p>
      </div>

      {data.map((certification, index) => (
        <div key={certification.id} className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-800 flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Certification {index + 1}
            </h3>
            {data.length > 1 && (
              <button
                type="button"
                onClick={() => removeCertification(certification.id)}
                className="text-red-500 hover:text-red-700 p-1 transition-colors duration-200"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Certification Name *</label>
              <input
                type="text"
                value={certification.name}
                onChange={(e) => updateCertification(certification.id, 'name', e.target.value)}
                className={inputClass}
                placeholder="AWS Certified Solutions Architect"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Issuing Organization *</label>
              <input
                type="text"
                value={certification.issuer}
                onChange={(e) => updateCertification(certification.id, 'issuer', e.target.value)}
                className={inputClass}
                placeholder="Amazon Web Services"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Issue Date *</label>
              <input
                type="text"
                value={certification.date}
                onChange={(e) => updateCertification(certification.id, 'date', e.target.value)}
                className={inputClass}
                placeholder="Jun 2023"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Credential Link (Optional)</label>
              <input
                type="url"
                value={certification.link || ''}
                onChange={(e) => updateCertification(certification.id, 'link', e.target.value)}
                className={inputClass}
                placeholder="https://credential-verification-link.com"
              />
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addCertification}
        className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-all duration-200 flex items-center justify-center"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Another Certification
      </button>
    </div>
  );
};