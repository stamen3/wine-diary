'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Image from 'next/image';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import { Wine } from '@/types/wine';
import { getWineById, deleteWine } from '@/lib/firebase';

export default function WineDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [wine, setWine] = useState<Wine | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (id) {
      loadWine();
    }
  }, [id]);

  const loadWine = async () => {
    try {
      setLoading(true);
      const wineData = await getWineById(id);
      setWine(wineData);
    } catch (error) {
      console.error('ワインの取得に失敗:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!wine || !confirm('この記録を削除しますか？')) return;

    setIsDeleting(true);
    try {
      await deleteWine(id);
      router.push('/');
    } catch (error) {
      console.error('削除エラー:', error);
      alert('削除に失敗しました');
    } finally {
      setIsDeleting(false);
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

  if (loading) {
    return (
      <div className="text-center py-12 text-gray-500">読み込み中...</div>
    );
  }

  if (!wine) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-4">記録が見つかりません</p>
        <button
          onClick={() => router.push('/')}
          className="text-wine-600 hover:underline"
        >
          ホームに戻る
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      {/* ヘッダー */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {wine.wineName || '名称未設定'}
          </h1>
          <p className="text-gray-500 mt-1">
            {wine.vintage && `${wine.vintage}年`}
            {wine.vintage && wine.region && ' · '}
            {wine.region}
          </p>
        </div>
        <span className="px-3 py-1 text-sm bg-wine-100 text-wine-700 rounded-full">
          {getWineTypeLabel(wine.wineType)}
        </span>
      </div>

      {/* 画像 */}
      {wine.imageUrl && (
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="relative w-full aspect-[3/4] max-w-xs mx-auto rounded-lg overflow-hidden">
            <Image
              src={wine.imageUrl}
              alt={wine.wineName || 'エチケット'}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}

      {/* 基本情報 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">基本情報</h3>
        <dl className="grid grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-gray-500">テイスティング日</dt>
            <dd className="font-medium">
              {format(new Date(wine.tastingDate), 'yyyy年M月d日', { locale: ja })}
            </dd>
          </div>
          {wine.price && (
            <div>
              <dt className="text-sm text-gray-500">価格</dt>
              <dd className="font-medium">¥{wine.price.toLocaleString()}</dd>
            </div>
          )}
        </dl>
      </div>

      {/* 外観 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          👁️ 外観（Appearance）
        </h3>
        <dl className="grid grid-cols-3 gap-4">
          <div>
            <dt className="text-sm text-gray-500">Clarity</dt>
            <dd className="font-medium capitalize">{wine.appearance.clarity}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Intensity</dt>
            <dd className="font-medium capitalize">{wine.appearance.intensity}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Color</dt>
            <dd className="font-medium capitalize">{wine.appearance.color}</dd>
          </div>
        </dl>
      </div>

      {/* 香り */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          👃 香り（Nose）
        </h3>
        <dl className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <dt className="text-sm text-gray-500">Condition</dt>
              <dd className="font-medium capitalize">{wine.nose.condition}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Intensity</dt>
              <dd className="font-medium capitalize">{wine.nose.intensity}</dd>
            </div>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Development</dt>
            <dd className="font-medium capitalize">{wine.nose.development}</dd>
          </div>
          {wine.nose.characteristics.length > 0 && (
            <div>
              <dt className="text-sm text-gray-500 mb-2">Characteristics</dt>
              <dd className="flex flex-wrap gap-1">
                {wine.nose.characteristics.map((char) => (
                  <span
                    key={char}
                    className="px-2 py-1 text-xs bg-wine-100 text-wine-700 rounded-full"
                  >
                    {char}
                  </span>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* 味わい */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          👅 味わい（Palate）
        </h3>
        <dl className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <dt className="text-sm text-gray-500">Sweetness</dt>
              <dd className="font-medium capitalize">{wine.palate.sweetness}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Acidity</dt>
              <dd className="font-medium capitalize">{wine.palate.acidity}</dd>
            </div>
            {wine.wineType === 'red' && (
              <div>
                <dt className="text-sm text-gray-500">Tannin</dt>
                <dd className="font-medium capitalize">{wine.palate.tannin}</dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-gray-500">Alcohol</dt>
              <dd className="font-medium capitalize">{wine.palate.alcohol}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Body</dt>
              <dd className="font-medium capitalize">{wine.palate.body}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Finish</dt>
              <dd className="font-medium capitalize">{wine.palate.finish}</dd>
            </div>
          </div>
          {wine.palate.flavorCharacteristics.length > 0 && (
            <div>
              <dt className="text-sm text-gray-500 mb-2">Flavor Characteristics</dt>
              <dd className="flex flex-wrap gap-1">
                {wine.palate.flavorCharacteristics.map((flavor) => (
                  <span
                    key={flavor}
                    className="px-2 py-1 text-xs bg-wine-100 text-wine-700 rounded-full"
                  >
                    {flavor}
                  </span>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* 結論 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          📝 結論（Conclusions）
        </h3>
        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div>
            <dt className="text-sm text-gray-500">Quality</dt>
            <dd className="font-medium capitalize">{wine.conclusions.quality}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Aging Potential</dt>
            <dd className="font-medium capitalize">
              {wine.conclusions.agingPotential}
            </dd>
          </div>
          {wine.conclusions.drinkingWindow && (
            <div>
              <dt className="text-sm text-gray-500">Drinking Window</dt>
              <dd className="font-medium">{wine.conclusions.drinkingWindow}</dd>
            </div>
          )}
        </dl>
      </div>

      {/* メモ */}
      {wine.notes && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            📋 メモ（Notes）
          </h3>
          <p className="text-gray-700 whitespace-pre-wrap">{wine.notes}</p>
        </div>
      )}

      {/* 操作ボタン */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto flex gap-4">
          <button
            onClick={() => router.back()}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            戻る
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="px-4 py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 disabled:opacity-50"
          >
            {isDeleting ? '削除中...' : '削除'}
          </button>
        </div>
      </div>
    </div>
  );
}
