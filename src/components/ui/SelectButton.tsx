'use client';

import React from 'react';

interface SelectButtonProps {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
}

export default function SelectButton({
  options,
  value,
  onChange,
  label,
  className = ''
}: SelectButtonProps) {
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
              value === option.value
                ? 'bg-wine-600 text-white border-wine-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-wine-400 hover:bg-wine-50'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
