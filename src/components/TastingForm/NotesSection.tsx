'use client';

import React from 'react';

interface NotesSectionProps {
  notes: string;
  onChange: (notes: string) => void;
}

export default function NotesSection({ notes, onChange }: NotesSectionProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <span className="text-xl">📋</span>
        メモ（Notes）
      </h3>

      <textarea
        value={notes}
        onChange={(e) => onChange(e.target.value)}
        placeholder="食事とのペアリング、購入場所、感想などを自由に記録..."
        rows={4}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500 resize-none"
      />
    </div>
  );
}
