'use client';

import React from 'react';

interface MultiSelectButtonProps {
  options: { value: string; label: string }[];
  values: string[];
  onChange: (values: string[]) => void;
  label?: string;
  className?: string;
}

export default function MultiSelectButton({
  options,
  values,
  onChange,
  label,
  className = ''
}: MultiSelectButtonProps) {
  const toggleValue = (value: string) => {
    if (values.includes(value)) {
      onChange(values.filter((v) => v !== value));
    } else {
      onChange([...values, value]);
    }
  };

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
            onClick={() => toggleValue(option.value)}
            className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
              values.includes(option.value)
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
