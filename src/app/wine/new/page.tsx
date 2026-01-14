'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import ImageUploader from '@/components/ImageUploader';
import AppearanceSection from '@/components/TastingForm/AppearanceSection';
import NoseSection from '@/components/TastingForm/NoseSection';
import PalateSection from '@/components/TastingForm/PalateSection';
import ConclusionsSection from '@/components/TastingForm/ConclusionsSection';
import NotesSection from '@/components/TastingForm/NotesSection';
import SelectButton from '@/components/ui/SelectButton';
import { Wine, initialWine, WineType } from '@/types/wine';
import { wineTypeOptions } from '@/constants/tastingOptions';
import { addWine, uploadImage } from '@/lib/firebase';

export default function NewWinePage() {
  const router = useRouter();
  const [wine, setWine] = useState(initialWine);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleImageSelect = (file: File) => {
    setImageFile(file);
  };

  const handleAnalyzeImage = async () => {
    if (!imageFile) return;

    setIsAnalyzing(true);
    try {
      const formData = new FormData();
      formData.append('image', imageFile);

      const response = await fetch('/api/vision', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        if (data.wineInfo) {
          setWine((prev) => ({
            ...prev,
            wineName: data.wineInfo.wineName || prev.wineName,
            vintage: data.wineInfo.vintage || prev.vintage,
            region: data.wineInfo.region || prev.region,
          }));
        }
      }
    } catch (error) {
      console.error('画像解析エラー:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      let imageUrl = '';
      const wineId = Date.now().toString();

      if (imageFile) {
        imageUrl = await uploadImage(imageFile, wineId);
      }

      await addWine({
        ...wine,
        imageUrl,
      });

      router.push('/');
    } catch (error) {
      console.error('保存エラー:', error);
      alert('保存に失敗しました');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <h1 className="text-2xl font-bold text-gray-900">新規記録</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 画像アップロード */}
        <ImageUploader
          imageUrl={wine.imageUrl}
          onImageSelect={handleImageSelect}
          onAnalyze={handleAnalyzeImage}
          isAnalyzing={isAnalyzing}
        />

        {/* 基本情報 */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-xl">🍷</span>
            基本情報
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ワイン名
              </label>
              <input
                type="text"
                value={wine.wineName}
                onChange={(e) =>
                  setWine((prev) => ({ ...prev, wineName: e.target.value }))
                }
                placeholder="ワイン名を入力"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500"
              />
            </div>

            <SelectButton
              label="ワインタイプ"
              options={wineTypeOptions}
              value={wine.wineType}
              onChange={(value) =>
                setWine((prev) => ({
                  ...prev,
                  wineType: value as WineType,
                  appearance: { ...prev.appearance, color: '' },
                }))
              }
            />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ヴィンテージ
                </label>
                <input
                  type="number"
                  value={wine.vintage || ''}
                  onChange={(e) =>
                    setWine((prev) => ({
                      ...prev,
                      vintage: e.target.value ? parseInt(e.target.value) : null,
                    }))
                  }
                  placeholder="2020"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  価格（円）
                </label>
                <input
                  type="number"
                  value={wine.price || ''}
                  onChange={(e) =>
                    setWine((prev) => ({
                      ...prev,
                      price: e.target.value ? parseInt(e.target.value) : null,
                    }))
                  }
                  placeholder="3000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                産地
              </label>
              <input
                type="text"
                value={wine.region}
                onChange={(e) =>
                  setWine((prev) => ({ ...prev, region: e.target.value }))
                }
                placeholder="産地を入力"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                テイスティング日
              </label>
              <input
                type="date"
                value={format(wine.tastingDate, 'yyyy-MM-dd')}
                onChange={(e) =>
                  setWine((prev) => ({
                    ...prev,
                    tastingDate: new Date(e.target.value),
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500"
              />
            </div>
          </div>
        </div>

        {/* テイスティング評価 */}
        <AppearanceSection
          appearance={wine.appearance}
          wineType={wine.wineType}
          onChange={(appearance) => setWine((prev) => ({ ...prev, appearance }))}
        />

        <NoseSection
          nose={wine.nose}
          onChange={(nose) => setWine((prev) => ({ ...prev, nose }))}
        />

        <PalateSection
          palate={wine.palate}
          wineType={wine.wineType}
          onChange={(palate) => setWine((prev) => ({ ...prev, palate }))}
        />

        <ConclusionsSection
          conclusions={wine.conclusions}
          onChange={(conclusions) =>
            setWine((prev) => ({ ...prev, conclusions }))
          }
        />

        <NotesSection
          notes={wine.notes}
          onChange={(notes) => setWine((prev) => ({ ...prev, notes }))}
        />

        {/* 保存ボタン */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="max-w-4xl mx-auto flex gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              キャンセル
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 px-4 py-3 bg-wine-600 text-white rounded-lg hover:bg-wine-700 disabled:opacity-50"
            >
              {isSaving ? '保存中...' : '保存する'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
