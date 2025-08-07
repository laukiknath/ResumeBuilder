import React from 'react';
import { FileText } from 'lucide-react';

interface ProfileSummaryFormProps {
  data: string;
  onChange: (data: string) => void;
}

export const ProfileSummaryForm: React.FC<ProfileSummaryFormProps> = ({ data, onChange }) => {
  const textareaClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white resize-none";

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Professional Summary</h2>
        <p className="text-gray-600">Write a compelling summary that highlights your key strengths and career objectives</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          <FileText className="inline w-4 h-4 mr-1" />
          Profile Summary *
        </label>
        <textarea
          value={data}
          onChange={(e) => onChange(e.target.value)}
          className={textareaClass}
          rows={6}
          placeholder="A passionate software developer with 5+ years of experience in building scalable web applications. Skilled in React, Node.js, and cloud technologies. Seeking to leverage my expertise in full-stack development to contribute to innovative projects..."
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          Tip: Keep it concise (2-4 sentences) and focus on your most relevant skills and achievements.
        </p>
      </div>
    </div>
  );
};