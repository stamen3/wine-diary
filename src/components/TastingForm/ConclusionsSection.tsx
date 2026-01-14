'use client';

import React from 'react';
import SelectButton from '@/components/ui/SelectButton';
import { Conclusions } from '@/types/wine';
import { qualityOptions, agingPotentialOptions } from '@/constants/tastingOptions';

interface ConclusionsSectionProps {
  conclusions: Conclusions;
  onChange: (conclusions: Conclusions) => void;
}

export default function ConclusionsSection({
  conclusions,
  onChange
}: ConclusionsSectionProps) {
  const handleChange = (key: keyof Conclusions, value: string) => {
    onChange({ ...conclusions, [key]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <span className="text-xl">📝</span>
        結論（Conclusions）
      </h3>

      <SelectButton
        label="品質評価（Quality Level）"
        options={qualityOptions}
        value={conclusions.quality}
        onChange={(value) => handleChange('quality', value)}
      />

      <SelectButton
        label="熟成ポテンシャル（Aging Potential）"
        options={agingPotentialOptions}
        value={conclusions.agingPotential}
        onChange={(value) => handleChange('agingPotential', value)}
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          飲み頃（Drinking Window）
        </label>
        <input
          type="text"
          value={conclusions.drinkingWindow}
          onChange={(e) => handleChange('drinkingWindow', e.target.value)}
          placeholder="例: 2024-2030"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500"
        />
      </div>
    </div>
  );
}
