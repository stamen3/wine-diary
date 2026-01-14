import { NextRequest, NextResponse } from 'next/server';

// Google Cloud Vision APIを使用してエチケット画像からテキストを抽出
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('image') as File;

    if (!file) {
      return NextResponse.json(
        { error: '画像ファイルが必要です' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GOOGLE_CLOUD_VISION_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Vision API キーが設定されていません' },
        { status: 500 }
      );
    }

    // ファイルをBase64に変換
    const bytes = await file.arrayBuffer();
    const base64Image = Buffer.from(bytes).toString('base64');

    // Vision APIにリクエスト
    const visionResponse = await fetch(
      `https://vision.googleapis.com/v1/images:annotate?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          requests: [
            {
              image: {
                content: base64Image,
              },
              features: [
                {
                  type: 'TEXT_DETECTION',
                  maxResults: 10,
                },
                {
                  type: 'LOGO_DETECTION',
                  maxResults: 5,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!visionResponse.ok) {
      const errorData = await visionResponse.json();
      console.error('Vision API error:', errorData);
      return NextResponse.json(
        { error: 'Vision APIのリクエストに失敗しました' },
        { status: 500 }
      );
    }

    const visionData = await visionResponse.json();
    const textAnnotations = visionData.responses?.[0]?.textAnnotations || [];
    const fullText = textAnnotations[0]?.description || '';

    // テキストからワイン情報を抽出
    const wineInfo = extractWineInfo(fullText);

    return NextResponse.json({
      success: true,
      rawText: fullText,
      wineInfo,
    });
  } catch (error) {
    console.error('Error processing image:', error);
    return NextResponse.json(
      { error: '画像の処理中にエラーが発生しました' },
      { status: 500 }
    );
  }
}

// テキストからワイン情報を抽出する関数
function extractWineInfo(text: string): {
  wineName: string;
  vintage: number | null;
  region: string;
} {
  const lines = text.split('\n').filter((line) => line.trim());

  // ヴィンテージ（4桁の年）を探す
  const vintageMatch = text.match(/\b(19|20)\d{2}\b/);
  const vintage = vintageMatch ? parseInt(vintageMatch[0], 10) : null;

  // 有名な産地のキーワード
  const regions = [
    // フランス
    'Bordeaux', 'Bourgogne', 'Burgundy', 'Champagne', 'Alsace', 'Loire',
    'Rhône', 'Rhone', 'Provence', 'Languedoc', 'Côtes du Rhône',
    'Saint-Émilion', 'Pauillac', 'Margaux', 'Pomerol', 'Médoc',
    'Chablis', 'Beaujolais', 'Sauternes',
    // イタリア
    'Toscana', 'Tuscany', 'Piemonte', 'Piedmont', 'Veneto', 'Sicilia',
    'Chianti', 'Barolo', 'Barbaresco', 'Brunello', 'Amarone',
    // スペイン
    'Rioja', 'Ribera del Duero', 'Priorat', 'Rías Baixas',
    // ドイツ
    'Mosel', 'Rheingau', 'Pfalz',
    // アメリカ
    'Napa Valley', 'Sonoma', 'California', 'Oregon', 'Washington',
    // オーストラリア
    'Barossa', 'McLaren Vale', 'Hunter Valley', 'Margaret River',
    // ニュージーランド
    'Marlborough', 'Central Otago',
    // チリ・アルゼンチン
    'Maipo', 'Colchagua', 'Mendoza',
    // 日本
    '山梨', '長野', '北海道', '山形',
  ];

  let region = '';
  for (const r of regions) {
    if (text.toLowerCase().includes(r.toLowerCase())) {
      region = r;
      break;
    }
  }

  // ワイン名（最初の2行程度を結合）
  const wineName = lines.slice(0, 2).join(' ').trim();

  return {
    wineName,
    vintage,
    region,
  };
}
