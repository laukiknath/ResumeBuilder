import React from 'react';
import { User, Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';
import { PersonalInfo } from '../types/resume';

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
}

export const PersonalInfoForm: React.FC<PersonalInfoFormProps> = ({ data, onChange }) => {
  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const inputClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Personal Information</h2>
        <p className="text-gray-600">Let's start with your basic contact details</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>
            <User className="inline w-4 h-4 mr-1" />
            Full Name *
          </label>
          <input
            type="text"
            value={data.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            className={inputClass}
            placeholder="John Doe"
            required
          />
        </div>

        <div>
          <label className={labelClass}>
            <Mail className="inline w-4 h-4 mr-1" />
            Email Address *
          </label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={inputClass}
            placeholder="john@example.com"
            required
          />
        </div>

        <div>
          <label className={labelClass}>
            <Phone className="inline w-4 h-4 mr-1" />
            Phone Number *
          </label>
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className={inputClass}
            placeholder="+1 (555) 123-4567"
            required
          />
        </div>

        <div>
          <label className={labelClass}>
            <MapPin className="inline w-4 h-4 mr-1" />
            Address *
          </label>
          <input
            type="text"
            value={data.address}
            onChange={(e) => handleChange('address', e.target.value)}
            className={inputClass}
            placeholder="City, State, Country"
            required
          />
        </div>

        <div>
          <label className={labelClass}>
            <Linkedin className="inline w-4 h-4 mr-1" />
            LinkedIn Profile
          </label>
          <input
            type="url"
            value={data.linkedin || ''}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            className={inputClass}
            placeholder="https://linkedin.com/in/johndoe"
          />
        </div>

        <div>
          <label className={labelClass}>
            <Globe className="inline w-4 h-4 mr-1" />
            Website/Portfolio
          </label>
          <input
            type="url"
            value={data.website || ''}
            onChange={(e) => handleChange('website', e.target.value)}
            className={inputClass}
            placeholder="https://johndoe.com"
          />
        </div>
      </div>
    </div>
  );
};