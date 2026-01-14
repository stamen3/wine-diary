'use client';

import React, { useState } from 'react';
import SelectButton from '@/components/ui/SelectButton';
import MultiSelectButton from '@/components/ui/MultiSelectButton';
import { Palate, WineType } from '@/types/wine';
import {
  sweetnessOptions,
  levelOptions5,
  alcoholOptions,
  bodyOptions,
  intensityOptions5,
  finishOptions,
  aromaCategories
} from '@/constants/tastingOptions';

interface PalateSectionProps {
  palate: Palate;
  wineType: WineType;
  onChange: (palate: Palate) => void;
}

export default function PalateSection({
  palate,
  wineType,
  onChange
}: PalateSectionProps) {
  const [showFlavorOptions, setShowFlavorOptions] = useState(false);

  const handleChange = (key: keyof Palate, value: unknown) => {
    onChange({ ...palate, [key]: value });
  };

  // フレーバーは香りと同じ選択肢を使用
  const flavorOptions = [
    ...aromaCategories.primary.options,
    ...aromaCategories.secondary.options,
    ...aromaCategories.tertiary.options
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <span className="text-xl">👅</span>
        味わい（Palate）
      </h3>

      <SelectButton
        label="甘味（Sweetness）"
        options={sweetnessOptions}
        value={palate.sweetness}
        onChange={(value) => handleChange('sweetness', value)}
      />

      <SelectButton
        label="酸味（Acidity）"
        options={levelOptions5}
        value={palate.acidity}
        onChange={(value) => handleChange('acidity', value)}
      />

      {/* タンニンは赤ワインのみ表示 */}
      {wineType === 'red' && (
        <SelectButton
          label="タンニン（Tannin）"
          options={levelOptions5}
          value={palate.tannin}
          onChange={(value) => handleChange('tannin', value)}
        />
      )}

      <SelectButton
        label="アルコール（Alcohol）"
        options={alcoholOptions}
        value={palate.alcohol}
        onChange={(value) => handleChange('alcohol', value)}
      />

      <SelectButton
        label="ボディ（Body）"
        options={bodyOptions}
        value={palate.body}
        onChange={(value) => handleChange('body', value)}
      />

      <SelectButton
        label="フレーバーの強さ（Flavor Intensity）"
        options={intensityOptions5}
        value={palate.flavorIntensity}
        onChange={(value) => handleChange('flavorIntensity', value)}
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          フレーバー特徴（Flavor Characteristics）
        </label>
        <button
          type="button"
          onClick={() => setShowFlavorOptions(!showFlavorOptions)}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-left hover:bg-gray-50 flex items-center justify-between"
        >
          <span className="text-gray-700">
            {palate.flavorCharacteristics.length > 0
              ? `${palate.flavorCharacteristics.length}個選択中`
              : '選択してください'}
          </span>
          <span className="text-gray-400">{showFlavorOptions ? '▲' : '▼'}</span>
        </button>
        {showFlavorOptions && (
          <div className="mt-2 p-4 border border-gray-200 rounded-lg max-h-60 overflow-y-auto">
            <MultiSelectButton
              options={flavorOptions}
              values={palate.flavorCharacteristics}
              onChange={(values) => handleChange('flavorCharacteristics', values)}
            />
          </div>
        )}
        {palate.flavorCharacteristics.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {palate.flavorCharacteristics.map((flavor) => (
              <span
                key={flavor}
                className="inline-flex items-center px-2 py-1 text-xs bg-wine-100 text-wine-700 rounded-full"
              >
                {flavor}
                <button
                  type="button"
                  onClick={() =>
                    handleChange(
                      'flavorCharacteristics',
                      palate.flavorCharacteristics.filter((f) => f !== flavor)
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
        label="余韻（Finish）"
        options={finishOptions}
        value={palate.finish}
        onChange={(value) => handleChange('finish', value)}
      />
    </div>
  );
}
