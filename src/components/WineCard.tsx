'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import { Wine } from '@/types/wine';

interface WineCardProps {
  wine: Wine;
}

export default function WineCard({ wine }: WineCardProps) {
  const formatDate = (date: Date) => {
    return format(new Date(date), 'yyyy年M月d日', { locale: ja });
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'outstanding':
        return 'bg-yellow-100 text-yellow-800';
      case 'very good':
        return 'bg-green-100 text-green-800';
      case 'good':
        return 'bg-blue-100 text-blue-800';
      case 'acceptable':
        return 'bg-gray-100 text-gray-800';
      case 'poor':
        return 'bg-orange-100 text-orange-800';
      case 'faulty':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getWineTypeLabel = (type: string) => {
    switch (type) {
      case 'white':
        return '白';
      case 'rose':
        return 'ロゼ';
      case 'red':
        return '赤';
      default:
        return type;
    }
  };

  const getWineTypeColor = (type: string) => {
    switch (type) {
      case 'white':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'rose':
        return 'bg-pink-50 text-pink-700 border-pink-200';
      case 'red':
        return 'bg-wine-50 text-wine-700 border-wine-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <Link href={`/wine/${wine.id}`}>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
        <div className="flex">
          <div className="relative w-24 h-24 flex-shrink-0">
            {wine.imageUrl ? (
              <Image
                src={wine.imageUrl}
                alt={wine.wineName || 'ワインのエチケット'}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                <span className="text-gray-400 text-2xl">🍷</span>
              </div>
            )}
          </div>
          <div className="flex-1 p-3 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-medium text-gray-900 truncate">
                {wine.wineName || '名称未設定'}
              </h3>
              <span
                className={`text-xs px-2 py-0.5 rounded-full border ${getWineTypeColor(
                  wine.wineType
                )}`}
              >
                {getWineTypeLabel(wine.wineType)}
              </span>
            </div>
            <div className="mt-1 text-sm text-gray-500">
              {wine.vintage && <span>{wine.vintage}年</span>}
              {wine.vintage && wine.region && <span> · </span>}
              {wine.region && <span>{wine.region}</span>}
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${getQualityColor(
                  wine.conclusions.quality
                )}`}
              >
                {wine.conclusions.quality}
              </span>
              <span className="text-xs text-gray-400">
                {formatDate(wine.tastingDate)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
