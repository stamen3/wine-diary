// WSET Level 3 SAT テイスティング評価の選択肢

import { WineType } from '@/types/wine';

// 外観 - 色調の選択肢（ワインタイプ別）
export const colorOptions: Record<WineType, { value: string; label: string }[]> = {
  white: [
    { value: 'lemon-green', label: 'Lemon-green' },
    { value: 'lemon', label: 'Lemon' },
    { value: 'gold', label: 'Gold' },
    { value: 'amber', label: 'Amber' },
    { value: 'brown', label: 'Brown' }
  ],
  rose: [
    { value: 'pink', label: 'Pink' },
    { value: 'salmon', label: 'Salmon' },
    { value: 'orange', label: 'Orange' }
  ],
  red: [
    { value: 'purple', label: 'Purple' },
    { value: 'ruby', label: 'Ruby' },
    { value: 'garnet', label: 'Garnet' },
    { value: 'tawny', label: 'Tawny' },
    { value: 'brown', label: 'Brown' }
  ]
};

// 外観 - 澄んだ度合い
export const clarityOptions = [
  { value: 'clear', label: 'Clear' },
  { value: 'hazy', label: 'Hazy' }
];

// 外観 - 色の濃さ
export const intensityOptions = [
  { value: 'pale', label: 'Pale' },
  { value: 'medium', label: 'Medium' },
  { value: 'deep', label: 'Deep' }
];

// 香り - 状態
export const conditionOptions = [
  { value: 'clean', label: 'Clean' },
  { value: 'unclean', label: 'Unclean' }
];

// 香り・味わい共通 - 強さ（5段階）
export const intensityOptions5 = [
  { value: 'light', label: 'Light' },
  { value: 'medium-', label: 'Medium(-)' },
  { value: 'medium', label: 'Medium' },
  { value: 'medium+', label: 'Medium(+)' },
  { value: 'pronounced', label: 'Pronounced' }
];

// 香り - 発達段階
export const developmentOptions = [
  { value: 'youthful', label: 'Youthful' },
  { value: 'developing', label: 'Developing' },
  { value: 'fully developed', label: 'Fully Developed' },
  { value: 'tired', label: 'Tired' }
];

// 香り - アロマの特徴（カテゴリ別）
export const aromaCategories = {
  primary: {
    label: '第一アロマ（ブドウ由来）',
    options: [
      // フローラル
      { value: 'blossom', label: 'Blossom' },
      { value: 'rose', label: 'Rose' },
      { value: 'violet', label: 'Violet' },
      // グリーンフルーツ
      { value: 'green apple', label: 'Green Apple' },
      { value: 'pear', label: 'Pear' },
      // シトラス
      { value: 'lemon', label: 'Lemon' },
      { value: 'lime', label: 'Lime' },
      { value: 'grapefruit', label: 'Grapefruit' },
      { value: 'orange', label: 'Orange' },
      // ストーンフルーツ
      { value: 'peach', label: 'Peach' },
      { value: 'apricot', label: 'Apricot' },
      { value: 'nectarine', label: 'Nectarine' },
      // トロピカル
      { value: 'banana', label: 'Banana' },
      { value: 'lychee', label: 'Lychee' },
      { value: 'mango', label: 'Mango' },
      { value: 'passion fruit', label: 'Passion Fruit' },
      { value: 'pineapple', label: 'Pineapple' },
      // レッドフルーツ
      { value: 'redcurrant', label: 'Redcurrant' },
      { value: 'cranberry', label: 'Cranberry' },
      { value: 'raspberry', label: 'Raspberry' },
      { value: 'strawberry', label: 'Strawberry' },
      { value: 'red cherry', label: 'Red Cherry' },
      { value: 'red plum', label: 'Red Plum' },
      // ブラックフルーツ
      { value: 'blackcurrant', label: 'Blackcurrant' },
      { value: 'blackberry', label: 'Blackberry' },
      { value: 'blueberry', label: 'Blueberry' },
      { value: 'black cherry', label: 'Black Cherry' },
      { value: 'black plum', label: 'Black Plum' },
      // ハーバセウス
      { value: 'green bell pepper', label: 'Green Bell Pepper' },
      { value: 'grass', label: 'Grass' },
      { value: 'tomato leaf', label: 'Tomato Leaf' },
      { value: 'asparagus', label: 'Asparagus' },
      // ハーブ
      { value: 'eucalyptus', label: 'Eucalyptus' },
      { value: 'mint', label: 'Mint' },
      { value: 'fennel', label: 'Fennel' },
      { value: 'dill', label: 'Dill' },
      // スパイス
      { value: 'black pepper', label: 'Black Pepper' },
      { value: 'white pepper', label: 'White Pepper' },
      { value: 'liquorice', label: 'Liquorice' }
    ]
  },
  secondary: {
    label: '第二アロマ（発酵由来）',
    options: [
      // イースト
      { value: 'biscuit', label: 'Biscuit' },
      { value: 'bread', label: 'Bread' },
      { value: 'toast', label: 'Toast' },
      { value: 'pastry', label: 'Pastry' },
      { value: 'brioche', label: 'Brioche' },
      // MLF
      { value: 'butter', label: 'Butter' },
      { value: 'cheese', label: 'Cheese' },
      { value: 'cream', label: 'Cream' }
    ]
  },
  tertiary: {
    label: '第三アロマ（熟成由来）',
    options: [
      // オーク
      { value: 'vanilla', label: 'Vanilla' },
      { value: 'cloves', label: 'Cloves' },
      { value: 'nutmeg', label: 'Nutmeg' },
      { value: 'coconut', label: 'Coconut' },
      { value: 'cedar', label: 'Cedar' },
      { value: 'charred wood', label: 'Charred Wood' },
      { value: 'smoke', label: 'Smoke' },
      { value: 'chocolate', label: 'Chocolate' },
      { value: 'coffee', label: 'Coffee' },
      // 瓶内熟成
      { value: 'dried fruit', label: 'Dried Fruit' },
      { value: 'cooked fruit', label: 'Cooked Fruit' },
      { value: 'leather', label: 'Leather' },
      { value: 'earth', label: 'Earth' },
      { value: 'mushroom', label: 'Mushroom' },
      { value: 'meat', label: 'Meat' },
      { value: 'tobacco', label: 'Tobacco' },
      { value: 'wet leaves', label: 'Wet Leaves' },
      { value: 'forest floor', label: 'Forest Floor' },
      { value: 'caramel', label: 'Caramel' },
      { value: 'honey', label: 'Honey' },
      { value: 'almond', label: 'Almond' },
      { value: 'hazelnut', label: 'Hazelnut' },
      { value: 'walnut', label: 'Walnut' },
      { value: 'petrol', label: 'Petrol' },
      { value: 'cinnamon', label: 'Cinnamon' },
      { value: 'ginger', label: 'Ginger' }
    ]
  }
};

// 味わい - 甘味
export const sweetnessOptions = [
  { value: 'dry', label: 'Dry' },
  { value: 'off-dry', label: 'Off-dry' },
  { value: 'medium-dry', label: 'Medium-dry' },
  { value: 'medium-sweet', label: 'Medium-sweet' },
  { value: 'sweet', label: 'Sweet' },
  { value: 'luscious', label: 'Luscious' }
];

// 味わい - 酸味・タンニン（5段階）
export const levelOptions5 = [
  { value: 'low', label: 'Low' },
  { value: 'medium-', label: 'Medium(-)' },
  { value: 'medium', label: 'Medium' },
  { value: 'medium+', label: 'Medium(+)' },
  { value: 'high', label: 'High' }
];

// 味わい - アルコール（3段階）
export const alcoholOptions = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' }
];

// 味わい - ボディ
export const bodyOptions = [
  { value: 'light', label: 'Light' },
  { value: 'medium-', label: 'Medium(-)' },
  { value: 'medium', label: 'Medium' },
  { value: 'medium+', label: 'Medium(+)' },
  { value: 'full', label: 'Full' }
];

// 味わい - 余韻
export const finishOptions = [
  { value: 'short', label: 'Short' },
  { value: 'medium-', label: 'Medium(-)' },
  { value: 'medium', label: 'Medium' },
  { value: 'medium+', label: 'Medium(+)' },
  { value: 'long', label: 'Long' }
];

// 結論 - 品質評価
export const qualityOptions = [
  { value: 'faulty', label: 'Faulty' },
  { value: 'poor', label: 'Poor' },
  { value: 'acceptable', label: 'Acceptable' },
  { value: 'good', label: 'Good' },
  { value: 'very good', label: 'Very Good' },
  { value: 'outstanding', label: 'Outstanding' }
];

// 結論 - 熟成ポテンシャル
export const agingPotentialOptions = [
  { value: 'drink now', label: 'Drink Now' },
  { value: 'can age', label: 'Can Age' },
  { value: 'must age', label: 'Must Age' }
];

// ワインタイプ
export const wineTypeOptions = [
  { value: 'white', label: '白' },
  { value: 'rose', label: 'ロゼ' },
  { value: 'red', label: '赤' }
];
