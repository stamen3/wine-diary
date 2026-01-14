'use client';

import React, { useState, useEffect } from 'react';
import WineCard from '@/components/WineCard';
import { Wine } from '@/types/wine';
import { getWines } from '@/lib/firebase';

export default function ListPage() {
  const [wines, setWines] = useState<Wine[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  useEffect(() => {
    loadWines();
  }, []);

  const loadWines = async () => {
    try {
      setLoading(true);
      const wineList = await getWines();
      setWines(wineList);
    } catch (error) {
      console.error('ワインの取得に失敗:', error);
    } finally {
      setLoading(false);
    }
  };

  // フィルター適用
  const filteredWines = wines.filter((wine) => {
    const matchesSearch =
      searchQuery === '' ||
      wine.wineName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wine.region.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType === 'all' || wine.wineType === filterType;

    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">ワイン一覧</h1>

      {/* 検索・フィルター */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="ワイン名、産地で検索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'red', 'white', 'rose'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 text-sm rounded-lg border transition-colors ${
                  filterType === type
                    ? 'bg-wine-600 text-white border-wine-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-wine-400'
                }`}
              >
                {type === 'all'
                  ? '全て'
                  : type === 'red'
                  ? '赤'
                  : type === 'white'
                  ? '白'
                  : 'ロゼ'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 結果 */}
      <div className="text-sm text-gray-500">
        {filteredWines.length}件の記録
      </div>

      {/* ワイン一覧 */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">読み込み中...</div>
      ) : filteredWines.length > 0 ? (
        <div className="space-y-3">
          {filteredWines.map((wine) => (
            <WineCard key={wine.id} wine={wine} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">
          {wines.length === 0
            ? 'まだ記録がありません'
            : '検索条件に一致する記録がありません'}
        </div>
      )}
    </div>
  );
}
