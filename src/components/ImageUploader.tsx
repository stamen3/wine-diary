'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';

interface ImageUploaderProps {
  imageUrl: string;
  onImageSelect: (file: File) => void;
  onAnalyze?: () => void;
  isAnalyzing?: boolean;
}

export default function ImageUploader({
  imageUrl,
  onImageSelect,
  onAnalyze,
  isAnalyzing = false
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(imageUrl);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      onImageSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <span className="text-xl">📷</span>
        エチケット画像
      </h3>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      {previewUrl ? (
        <div className="space-y-4">
          <div className="relative w-full aspect-[3/4] max-w-xs mx-auto rounded-lg overflow-hidden border border-gray-200">
            <Image
              src={previewUrl}
              alt="エチケット画像"
              fill
              className="object-contain"
            />
          </div>
          <div className="flex gap-2 justify-center">
            <button
              type="button"
              onClick={handleClick}
              className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              画像を変更
            </button>
            {onAnalyze && (
              <button
                type="button"
                onClick={onAnalyze}
                disabled={isAnalyzing}
                className="px-4 py-2 text-sm bg-wine-600 text-white rounded-lg hover:bg-wine-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAnalyzing ? '解析中...' : '画像から情報を取得'}
              </button>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="w-full aspect-[3/4] max-w-xs mx-auto border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center hover:border-wine-400 hover:bg-wine-50 transition-colors"
        >
          <span className="text-4xl mb-2">📷</span>
          <span className="text-gray-600">クリックして画像を選択</span>
          <span className="text-sm text-gray-400 mt-1">
            またはドラッグ＆ドロップ
          </span>
        </button>
      )}
    </div>
  );
}
