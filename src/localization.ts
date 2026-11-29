export type Locale = "ko" | "ja" | "en";
export const LOCALES: Locale[] = ["ko", "ja", "en"];
export const LANGUAGE_NAMES = { ko: "한국어", ja: "日本語", en: "English" };
export const LOCALE_STORAGE_KEY = "oomooru:locale:v1";

export function nextLocale(locale: Locale): Locale {
  return LOCALES[(LOCALES.indexOf(locale) + 1) % LOCALES.length];
}

export function parseLocale(value: string | null): Locale {
  return LOCALES.includes(value as Locale) ? value as Locale : "ko";
}

const copy = {
  "윤종운": ["ユン・ジョンウン", "Jongwoon Yoon"],
  "게임 프로그래머": ["ゲームプログラマー", "Game Programmer"],
  "게임 기획자": ["ゲームプランナー", "Game Designer"],
  "시스템 개발 및 디자인": ["システム開発・デザイン", "Engineer & Designer"],
  "프론트엔드 프리랜서": ["フリーランスのフロントエンド開発者", "Front-end Freelancer"],
  "일본 (주) CyberAgent | 총 3년 6개월": ["日本・株式会社サイバーエージェント | 計3年6か月", "CyberAgent, Inc., Japan | 3 years 6 months"],
  "일본 (주) CyberAgent | 총 10개월": ["日本・株式会社サイバーエージェント | 計10か月", "CyberAgent, Inc., Japan | 10 months"],
  "한국 카드냥 | 총 3년": ["韓国・カードニャン | 計3年", "Cardnyang, South Korea | 3 years"],
  "프리랜서 | 총 6개월": ["フリーランス | 計6か月", "Freelance | 6 months"],
  "일본 (주) 라이트코드 | 2026.02. ~ 현재": ["日本・株式会社ライトコード | 2026.02. ～ 現在", "Lightcode Co., Ltd., Japan | 2026.02. – Present"],
  "서울 고등학교 졸업": ["ソウル高等学校 卒業", "Graduated from Seoul High School"],
  "일본 HAL도쿄 게임학부 게임기획학과 졸업": ["日本・HAL東京 ゲーム学部 ゲーム企画学科 卒業", "Graduated from the Game Planning Program, HAL Tokyo, Japan"],
  "일본 (주) 사이버에이전트 입사": ["日本・株式会社サイバーエージェント 入社", "Joined CyberAgent, Inc., Japan"],
  "일본 (주) 사이버에이전트 자회사 GCrest": ["日本・サイバーエージェントグループ GCREST", "GCREST, CyberAgent Group, Japan"],
  "호시나리 에코즈 | Unity | 아웃게임 클라이언트": ["星鳴エコーズ | Unity | アウトゲームのクライアント開発", "Hoshinari Echoes | Unity | Out-of-game client development"],
  "호시나리 에코즈 Offline | Unity | 아웃게임 클라이언트": ["星鳴エコーズ Offline | Unity | アウトゲームのクライアント開発", "Hoshinari Echoes Offline | Unity | Out-of-game client development"],
  "꿈장인과 잊지 못할 검은 요정 | Unity | 아웃게임 클라이언트": ["夢職人と忘れじの黒い妖精 | Unity | アウトゲームのクライアント開発", "Yumekuro | Unity | Out-of-game client development"],
  "일본 (주) 사이버에이전트 자회사 QualiArts": ["日本・サイバーエージェントグループ QualiArts", "QualiArts, CyberAgent Group, Japan"],
  "학원 아이돌마스터 | Unity | 게임 기획자 (UI/콘텐츠)": ["学園アイドルマスター | Unity | ゲーム企画（UI・コンテンツ）", "Gakuen Idolmaster | Unity | Game design (UI/content)"],
  "트레이딩 카드 게임샵 카드냥": ["トレーディングカードゲームショップ カードニャン", "Cardnyang Trading Card Game Shop"],
  "웹 디자인 / 시스템 개발 | Adobe CC / Google Apps Script": ["Webデザイン・システム開発 | Adobe CC / Google Apps Script", "Web design / Systems development | Adobe CC / Google Apps Script"],
  "프리랜스 및 개인 개발": ["フリーランス・個人開発", "Freelance & Independent Development"],
  "Minty Board | ReactNative | 개인 개발": ["Minty Board | ReactNative | 個人開発", "Minty Board | ReactNative | Independent project"],
  "2026 Portfolio | React | 개인 개발": ["2026 Portfolio | React | 個人開発", "2026 Portfolio | React | Independent project"],
  "스타라이트 TCG 인터렉티브 튜토리얼 | Unity": ["スターライトTCG インタラクティブチュートリアル | Unity", "Starlight TCG Interactive Tutorial | Unity"],
  "일본 (주) 라이트코드 입사": ["日本・株式会社ライトコード 入社", "Joined Lightcode Co., Ltd., Japan"],
  "개인 개발 서비스": ["個人開発サービス", "Independently Developed Service"],
  "DrawState · 초동 확률 계산기": ["DrawState · 初動確率計算ツール", "DrawState · Opening Hand Probability Calculator"],
  "projectDescription": [
    "トレーディングカードゲームのデッキ構成と初手の条件から、初動の成功確率を計算するWebサービスです。単純な確率計算から、マリガン・ドロー・サーチなど実際のプレイ手順を反映した高度な計算まで対応しています。",
    "A web service that calculates opening-hand success rates from a trading card game's deck composition and starting-hand requirements. It supports both simple probability calculations and advanced scenarios involving mulligans, draws, and searches.",
  ],
  "DrawState 사용해 보기": ["DrawStateを使ってみる", "Try DrawState"],
} as const;

export type TranslationKey = keyof typeof copy;
export const TRANSLATION_KEYS = Object.keys(copy) as TranslationKey[];

export function translate(locale: Locale, key: TranslationKey): string {
  if (locale !== "ko") return copy[key][locale === "ja" ? 0 : 1];
  if (key === "projectDescription") return "트레이딩 카드 게임의 덱 구성과 첫 패 조건을 바탕으로 초동 성공 확률을 계산하는 웹 서비스입니다. 단순 확률 계산부터 멀리건·드로우·서치 등 실제 플레이 흐름을 반영한 고급 계산까지 지원합니다.";
  return key;
}
