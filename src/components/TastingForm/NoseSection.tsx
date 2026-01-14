'use client';

import React, { useState } from 'react';
import SelectButton from '@/components/ui/SelectButton';
import MultiSelectButton from '@/components/ui/MultiSelectButton';
import { Nose } from '@/types/wine';
import {
  conditionOptions,
  intensityOptions5,
  developmentOptions,
  aromaCategories
} from '@/constants/tastingOptions';

interface NoseSectionProps {
  nose: Nose;
  onChange: (nose: Nose) => void;
}

export default function NoseSection({ nose, onChange }: NoseSectionProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const handleChange = (key: keyof Nose, value: unknown) => {
    onChange({ ...nose, [key]: value });
  };

  const toggleCategory = (category: string) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <span className="text-xl">👃</span>
        香り（Nose）
      </h3>

      <SelectButton
        label="状態（Condition）"
        options={conditionOptions}
        value={nose.condition}
        onChange={(value) => handleChange('condition', value)}
      />

      <SelectButton
        label="アロマの強さ（Intensity）"
        options={intensityOptions5}
        value={nose.intensity}
        onChange={(value) => handleChange('intensity', value)}
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          アロマの特徴（Aroma Characteristics）
        </label>
        <div className="space-y-2">
          {Object.entries(aromaCategories).map(([key, category]) => (
            <div key={key} className="border border-gray-200 rounded-lg">
              <button
                type="button"
                onClick={() => toggleCategory(key)}
                className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50"
              >
                <span className="font-medium text-gray-700">{category.label}</span>
                <span className="text-gray-400">
                  {expandedCategory === key ? '▲' : '▼'}
                </span>
              </button>
              {expandedCategory === key && (
                <div className="px-4 pb-4">
                  <MultiSelectButton
                    options={category.options}
                    values={nose.characteristics}
                    onChange={(values) => handleChange('characteristics', values)}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
        {nose.characteristics.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {nose.characteristics.map((char) => (
              <span
                key={char}
                className="inline-flex items-center px-2 py-1 text-xs bg-wine-100 text-wine-700 rounded-full"
              >
                {char}
                <button
                  type="button"
                  onClick={() =>
                    handleChange(
                      'characteristics',
                      nose.characteristics.filter((c) => c !== char)
                    )
                  }
                  className="ml-1 hover:text-wine-900"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <SelectButton
        label="発達段階（Development）"
        options={developmentOptions}
        value={nose.development}
        onChange={(value) => handleChange('development', value)}
      />
    </div>
  );
}
