'use client';

import React from 'react';
import SelectButton from '@/components/ui/SelectButton';
import { Appearance, WineType } from '@/types/wine';
import {
  clarityOptions,
  intensityOptions,
  colorOptions
} from '@/constants/tastingOptions';

interface AppearanceSectionProps {
  appearance: Appearance;
  wineType: WineType;
  onChange: (appearance: Appearance) => void;
}

export default function AppearanceSection({
  appearance,
  wineType,
  onChange
}: AppearanceSectionProps) {
  const handleChange = (key: keyof Appearance, value: string) => {
    onChange({ ...appearance, [key]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <span className="text-xl">👁️</span>
        外観（Appearance）
      </h3>

      <SelectButton
        label="澄んだ度合い（Clarity）"
        options={clarityOptions}
        value={appearance.clarity}
        onChange={(value) => handleChange('clarity', value)}
      />

      <SelectButton
        label="色の濃さ（Intensity）"
        options={intensityOptions}
        value={appearance.intensity}
        onChange={(value) => handleChange('intensity', value)}
      />

      <SelectButton
        label="色調（Color）"
        options={colorOptions[wineType]}
        value={appearance.color}
        onChange={(value) => handleChange('color', value)}
      />
    </div>
  );
}
