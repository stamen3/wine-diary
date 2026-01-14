'use client';

import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import { format, isSameDay } from 'date-fns';
import { ja } from 'date-fns/locale';
import { Wine } from '@/types/wine';

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

interface WineCalendarProps {
  wines: Wine[];
  onDateSelect: (date: Date) => void;
  selectedDate: Date | null;
}

export default function WineCalendar({
  wines,
  onDateSelect,
  selectedDate
}: WineCalendarProps) {
  const [value, setValue] = useState<Value>(selectedDate || new Date());

  useEffect(() => {
    if (selectedDate) {
      setValue(selectedDate);
    }
  }, [selectedDate]);

  // 特定の日付にワイン記録があるかチェック
  const hasWineOnDate = (date: Date): boolean => {
    return wines.some((wine) => isSameDay(new Date(wine.tastingDate), date));
  };

  // 特定の日付のワイン数を取得
  const getWineCountOnDate = (date: Date): number => {
    return wines.filter((wine) => isSameDay(new Date(wine.tastingDate), date)).length;
  };

  // カレンダーのタイルコンテンツ
  const tileContent = ({ date, view }: { date: Date; view: string }) => {
    if (view === 'month' && hasWineOnDate(date)) {
      const count = getWineCountOnDate(date);
      return (
        <div className="flex justify-center gap-0.5 mt-1">
          {Array.from({ length: Math.min(count, 3) }).map((_, i) => (
            <div key={i} className="wine-dot" />
          ))}
          {count > 3 && <span className="text-xs text-wine-600">+</span>}
        </div>
      );
    }
    return null;
  };

  const handleDateChange = (value: Value) => {
    setValue(value);
    if (value instanceof Date) {
      onDateSelect(value);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <Calendar
        onChange={handleDateChange}
        value={value}
        locale="ja-JP"
        formatDay={(locale, date) => format(date, 'd')}
        formatMonthYear={(locale, date) => format(date, 'yyyy年 M月', { locale: ja })}
        tileContent={tileContent}
        calendarType="gregory"
        prev2Label={null}
        next2Label={null}
      />
    </div>
  );
}
