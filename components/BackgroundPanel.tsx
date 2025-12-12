
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import { UploadCloudIcon } from './icons';

interface BackgroundPanelProps {
  onBackgroundSelect: (prompt: string) => void;
  onBackgroundUpload: (file: File) => void;
  isLoading: boolean;
}

const BACKGROUNDS = [
  { 
    name: 'Màu Xanh', 
    prompt: 'clean solid blue studio background, professional fashion photography', 
    className: 'bg-blue-500' 
  },
  { 
    name: 'Sang Trọng', 
    prompt: 'luxury modern interior living room background with elegant furniture, marble floors, bright natural lighting, blurred background', 
    className: 'bg-gradient-to-br from-amber-100 to-amber-300' 
  },
  { 
    name: 'Phòng Trọ', 
    prompt: 'simple cozy small dorm room background, realistic everyday setting, modest interior', 
    className: 'bg-stone-300' 
  },
  { 
    name: 'Gọn Gàng', 
    prompt: 'tidy organized minimalist bright living room background, clean atmosphere, white walls', 
    className: 'bg-gray-50 border border-gray-200' 
  },
];

const BackgroundPanel: React.FC<BackgroundPanelProps> = ({ onBackgroundSelect, onBackgroundUpload, isLoading }) => {
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type.startsWith('image/')) {
        onBackgroundUpload(file);
      }
    }
  };

  return (
    <div className="pt-6 border-t border-gray-400/50">
      <h2 className="text-xl font-serif tracking-wider text-gray-800 mb-3">Đổi Phông Nền</h2>
      <div className="grid grid-cols-3 gap-3">
        {BACKGROUNDS.map((bg) => (
          <button
            key={bg.name}
            onClick={() => onBackgroundSelect(bg.prompt)}
            disabled={isLoading}
            className="flex flex-col items-center justify-center gap-2 p-2 h-24 rounded-lg border border-gray-200 hover:border-gray-400 hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed group text-center"
          >
            <div className={`w-8 h-8 rounded-full shadow-sm ${bg.className}`} />
            <span className="text-xs font-medium text-gray-700 group-hover:text-gray-900 leading-tight">
              {bg.name}
            </span>
          </button>
        ))}
        
        <label className={`flex flex-col items-center justify-center gap-2 p-2 h-24 rounded-lg border-2 border-dashed border-gray-300 hover:border-gray-500 hover:bg-gray-50 transition-all cursor-pointer ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}>
           <UploadCloudIcon className="w-6 h-6 text-gray-500" />
           <span className="text-xs font-medium text-gray-600">Tải lên</span>
           <input 
             type="file" 
             className="hidden" 
             accept="image/png, image/jpeg, image/webp, image/avif, image/heic, image/heif"
             onChange={handleFileChange}
             disabled={isLoading}
           />
        </label>
      </div>
    </div>
  );
};

export default BackgroundPanel;
