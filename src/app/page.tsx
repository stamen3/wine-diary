'use client';

import React, { useState, useEffect } from 'react';
import { isSameDay, format } from 'date-fns';
import { ja } from 'date-fns/locale';
import WineCalendar from '@/components/WineCalendar';
import WineCard from '@/components/WineCard';
import { Wine } from '@/types/wine';
import { getWines } from '@/lib/firebase';

export default function HomePage() {
  const [wines, setWines] = useState<Wine[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);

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

  const selectedDateWines = selectedDate
    ? wines.filter((wine) =>
        isSameDay(new Date(wine.tastingDate), selectedDate)
      )
    : [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">カレンダー</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <WineCalendar
            wines={wines}
            onDateSelect={setSelectedDate}
            selectedDate={selectedDate}
          />
        </div>

        <div>
          {selectedDate ? (
            <div className="bg-white rounded-xl shadow-sm p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                {format(selectedDate, 'yyyy年M月d日（E）', { locale: ja })}の記録
              </h2>
              {loading ? (
                <div className="text-center py-8 text-gray-500">読み込み中...</div>
              ) : selectedDateWines.length > 0 ? (
                <div className="space-y-3">
                  {selectedDateWines.map((wine) => (
                    <WineCard key={wine.id} wine={wine} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  この日の記録はありません
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm p-4">
              <div className="text-center py-8 text-gray-500">
                日付を選択すると、その日の記録が表示されます
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 最近の記録 */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">最近の記録</h2>
        {loading ? (
          <div className="text-center py-8 text-gray-500">読み込み中...</div>
        ) : wines.length > 0 ? (
          <div className="space-y-3">
            {wines.slice(0, 5).map((wine) => (
              <WineCard key={wine.id} wine={wine} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            まだ記録がありません。右上の「+ 新規記録」から追加してください。
          </div>
        )}
      </div>
    </div>
  );
}
