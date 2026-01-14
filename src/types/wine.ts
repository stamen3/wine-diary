// ワインの型定義

export type WineType = 'white' | 'rose' | 'red';

// 外観（Appearance）
export interface Appearance {
  clarity: 'clear' | 'hazy';
  intensity: 'pale' | 'medium' | 'deep';
  color: string; // ワインタイプによって選択肢が変わる
}

// 香り（Nose）
export interface Nose {
  condition: 'clean' | 'unclean';
  intensity: 'light' | 'medium-' | 'medium' | 'medium+' | 'pronounced';
  characteristics: string[];
  development: 'youthful' | 'developing' | 'fully developed' | 'tired';
}

// 味わい（Palate）
export interface Palate {
  sweetness: 'dry' | 'off-dry' | 'medium-dry' | 'medium-sweet' | 'sweet' | 'luscious';
  acidity: 'low' | 'medium-' | 'medium' | 'medium+' | 'high';
  tannin: 'low' | 'medium-' | 'medium' | 'medium+' | 'high';
  alcohol: 'low' | 'medium' | 'high';
  body: 'light' | 'medium-' | 'medium' | 'medium+' | 'full';
  flavorIntensity: 'light' | 'medium-' | 'medium' | 'medium+' | 'pronounced';
  flavorCharacteristics: string[];
  finish: 'short' | 'medium-' | 'medium' | 'medium+' | 'long';
}

// 結論（Conclusions）
export interface Conclusions {
  quality: 'faulty' | 'poor' | 'acceptable' | 'good' | 'very good' | 'outstanding';
  agingPotential: 'drink now' | 'can age' | 'must age';
  drinkingWindow: string;
}

// ワイン記録
export interface Wine {
  id?: string;
  imageUrl: string;
  wineName: string;
  wineType: WineType;
  vintage: number | null;
  region: string;
  price: number | null;
  tastingDate: Date;
  appearance: Appearance;
  nose: Nose;
  palate: Palate;
  conclusions: Conclusions;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

// フォーム用の初期値
export const initialWine: Omit<Wine, 'id' | 'createdAt' | 'updatedAt'> = {
  imageUrl: '',
  wineName: '',
  wineType: 'red',
  vintage: null,
  region: '',
  price: null,
  tastingDate: new Date(),
  appearance: {
    clarity: 'clear',
    intensity: 'medium',
    color: ''
  },
  nose: {
    condition: 'clean',
    intensity: 'medium',
    characteristics: [],
    development: 'youthful'
  },
  palate: {
    sweetness: 'dry',
    acidity: 'medium',
    tannin: 'medium',
    alcohol: 'medium',
    body: 'medium',
    flavorIntensity: 'medium',
    flavorCharacteristics: [],
    finish: 'medium'
  },
  conclusions: {
    quality: 'good',
    agingPotential: 'drink now',
    drinkingWindow: ''
  },
  notes: ''
};
