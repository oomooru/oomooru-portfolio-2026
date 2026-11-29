// Original content recovered from Pages build d689154; subsequent edits are intentional.
import { translate } from "./localization";
import type { Locale, TranslationKey } from "./localization";
type Section = "PROFILE" | "SKILL SET" | "TIMELINE" | "PROJECT" | "CONTACT";

export default function PortfolioContent({ section, locale = "ko" }: { section: Section; locale?: Locale }) {
  const t = (key: TranslationKey) => <span data-localized="" data-reading-anchor="">{translate(locale, key)}</span>;
  if (section === "PROFILE") return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold mb-4 uppercase tracking-widest">
        {"PROFILE"}
      </h2>
      <div className="space-y-6">
        <div className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-4 mb-8">
          <span className="flex items-center justify-end">
            <div className="flex bg-white text-black font-bold px-2 py-1 rounded-md text-sm mt-1 text-right">
              {"Name."}
            </div>
          </span>
          <div className="pt-1">
            <span className="text-lg font-bold">
              {t("윤종운")}
            </span>
            <span hidden={locale === "en"} className="ml-2 text-sm text-gray-400 font-light">
              {"Jongwoon Yoon"}
            </span>
          </div>
          <span className="flex items-center justify-end">
            <div className="flex bg-white text-black font-bold px-2 py-1 rounded-md text-sm mt-1 text-right">
              {"Job."}
            </div>
          </span>
          <div className="space-y-2 pt-1">
            <div>
              <div>
                <span className="text-lg font-bold">
                  {t("게임 프로그래머")}
                </span>
                <span hidden={locale === "en"} className="ml-2 text-sm text-gray-400 font-light">
                  {"Game Programmer"}
                </span>
              </div>
              <span className="text-sm text-gray-400 font-light">
                {t("일본 (주) CyberAgent | 총 3년 6개월")}
              </span>
            </div>
            <div>
              <div>
                <span className="text-lg font-bold">
                  {t("게임 기획자")}
                </span>
                <span hidden={locale === "en"} className="ml-2 text-sm text-gray-400 font-light">
                  {"Game Designer"}
                </span>
              </div>
              <span className="text-sm text-gray-400 font-light">
                {t("일본 (주) CyberAgent | 총 10개월")}
              </span>
            </div>
            <div>
              <div>
                <span className="text-lg font-bold">
                  {t("시스템 개발 및 디자인")}
                </span>
                <span hidden={locale === "en"} className="ml-2 text-sm text-gray-400 font-light">
                  {"Engineer & Designer"}
                </span>
              </div>
              <span className="text-sm text-gray-400 font-light">
                {t("한국 카드냥 | 총 3년")}
              </span>
            </div>
            <div>
              <div>
                <span className="text-lg font-bold">
                  {t("프론트엔드 프리랜서")}
                </span>
                <span hidden={locale === "en"} className="ml-2 text-sm text-gray-400 font-light">
                  {"Front-end Freelancer"}
                </span>
              </div>
              <span className="text-sm text-gray-400 font-light">
                {t("프리랜서 | 총 6개월")}
              </span>
            </div>
            <div>
              <div>
                <span className="text-lg font-bold">{t("게임 프로그래머")}</span>
                <span hidden={locale === "en"} className="ml-2 text-sm text-gray-400 font-light">Game Programmer</span>
              </div>
              <span className="text-sm text-gray-400 font-light">
                {t("일본 (주) 라이트코드 | 2026.02. ~ 현재")}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 pt-4">
          <span className="bg-white/10 text-white text-xs font-medium px-4 pt-2 pb-3 rounded-full">
            {"#GENERALIST"}
          </span>
          <span className="bg-white/10 text-white text-xs font-medium px-4 pt-2 pb-3 rounded-full">
            {"#GAME"}
          </span>
          <span className="bg-white/10 text-white text-xs font-medium px-4 pt-2 pb-3 rounded-full">
            {"#PROGRAMMING"}
          </span>
          <span className="bg-white/10 text-white text-xs font-medium px-4 pt-2 pb-3 rounded-full">
            {"#DESIGN"}
          </span>
        </div>
      </div>
    </div>
  );
  if (section === "SKILL SET") return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold mb-4 uppercase tracking-widest">
        {"SKILL SET"}
      </h2>
      <div className="space-y-6">
        <div className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-4 mb-8">
          <span className="flex items-center justify-end">
            <div className="flex bg-white text-black font-bold px-2 py-1 rounded-md text-sm mt-1 text-right">
              {"Programming."}
            </div>
          </span>
          <div className="pt-1">
            <div>
              <span className="text-lg font-bold">
                {"Unity, C#,"}
              </span>
            </div>
            <span className="text-sm text-gray-400 font-light">
              {"HTML, CSS, JavaScript, TypeScript, React, ReactNative, Node.js ..."}
            </span>
          </div>
          <span className="flex items-center justify-end">
            <div className="flex bg-white text-black font-bold px-2 py-1 rounded-md text-sm mt-1 text-right">
              {"Design."}
            </div>
          </span>
          <div className="space-y-2 pt-1">
            <div>
              <div>
                <span className="text-lg font-bold">
                  {"Adobe XD, Figma,"}
                </span>
              </div>
              <span className="text-sm text-gray-400 font-light">
                {"Adobe Photoshop, Adobe Illustrator ..."}
              </span>
            </div>
          </div>
          <span className="flex items-center justify-end">
            <div className="flex bg-white text-black font-bold px-2 py-1 rounded-md text-sm mt-1 text-right">
              {"Language."}
            </div>
          </span>
          <div className="space-y-2 pt-1">
            <div>
              <div>
                <span className="text-lg font-bold">
                  {"Korean, Japanese,"}
                </span>
              </div>
              <span className="text-sm text-gray-400 font-light">
                {"English ..."}
              </span>
            </div>
          </div>
          <span className="flex items-center justify-end">
            <div className="flex bg-white text-black font-bold px-2 py-1 rounded-md text-sm mt-1 text-right">
              {"Etc."}
            </div>
          </span>
          <div className="space-y-2 pt-1">
            <div>
              <div>
                <span className="text-lg font-bold">
                  {"Git, Slack, Confluence ..."}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  if (section === "TIMELINE") return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold mb-4 uppercase tracking-widest">
        {"TIMELINE"}
      </h2>
      <div className="space-y-6">
        <div className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-4 mb-8">
          <span className="flex items-center justify-end">
            <div className="flex bg-white text-black font-black px-2 py-1 rounded-md text-sm mt-1 text-right">
              {"2014.02."}
            </div>
          </span>
          <div className="pt-1">
            <div>
              <span className="text-lg font-bold">
                {t("서울 고등학교 졸업")}
              </span>
            </div>
          </div>
          <span className="flex items-center justify-end">
            <div className="flex bg-white text-black font-black px-2 py-1 rounded-md text-sm mt-1 text-right">
              {"2018.03."}
            </div>
          </span>
          <div className="space-y-2 pt-1">
            <div>
              <span className="text-lg font-bold">
                {t("일본 HAL도쿄 게임학부 게임기획학과 졸업")}
              </span>
            </div>
          </div>
          <span className="flex items-center justify-end">
            <div className="flex bg-white text-black font-black px-2 py-1 rounded-md text-sm mt-1 text-right">
              {"2018.04."}
            </div>
          </span>
          <div className="space-y-2 pt-1">
            <div>
              <span className="text-lg font-bold">
                {t("일본 (주) 사이버에이전트 입사")}
              </span>
            </div>
          </div>
          <span className="flex items-center justify-end">
            <div className="flex flex-col bg-white px-2 py-1 rounded-md mt-1 text-right">
              <div className="text-black font-black text-sm">
                {"2018.07."}
              </div>
              <div className="text-black font-medium text-xs">
                {"~ 2021.02."}
              </div>
            </div>
          </span>
          <div className="space-y-2 pt-1">
            <div>
              <div>
                <span className="text-lg font-bold">
                  {t("일본 (주) 사이버에이전트 자회사 GCrest")}
                </span>
              </div>
              <div>
                <span className="text-sm text-gray-400 font-light">
                  {t("호시나리 에코즈 | Unity | 아웃게임 클라이언트")}
                </span>
              </div>
              <div>
                <span className="text-sm text-gray-400 font-light">
                  {t("호시나리 에코즈 Offline | Unity | 아웃게임 클라이언트")}
                </span>
              </div>
              <div>
                <span className="text-sm text-gray-400 font-light">
                  {t("꿈장인과 잊지 못할 검은 요정 | Unity | 아웃게임 클라이언트")}
                </span>
              </div>
            </div>
          </div>
          <span className="flex items-center justify-end">
            <div className="flex flex-col bg-white px-2 py-1 rounded-md mt-1 text-right">
              <div className="text-black font-black text-sm">
                {"2021.03."}
              </div>
              <div className="text-black font-medium text-xs">
                {"~ 2021.12."}
              </div>
            </div>
          </span>
          <div className="space-y-2 pt-1">
            <div>
              <div>
                <span className="text-lg font-bold">
                  {t("일본 (주) 사이버에이전트 자회사 QualiArts")}
                </span>
              </div>
              <div>
                <span className="text-sm text-gray-400 font-light">
                  {t("학원 아이돌마스터 | Unity | 게임 기획자 (UI/콘텐츠)")}
                </span>
              </div>
            </div>
          </div>
          <span className="flex items-center justify-end">
            <div className="flex flex-col bg-white px-2 py-1 rounded-md mt-1 text-right">
              <div className="text-black font-black text-sm">
                {"2022.03."}
              </div>
              <div className="text-black font-medium text-xs">
                {"~ 2025.05."}
              </div>
            </div>
          </span>
          <div className="space-y-2 pt-1">
            <div>
              <div>
                <span className="text-lg font-bold">
                  {t("트레이딩 카드 게임샵 카드냥")}
                </span>
              </div>
              <div>
                <span className="text-sm text-gray-400 font-light">
                  {t("웹 디자인 / 시스템 개발 | Adobe CC / Google Apps Script")}
                </span>
              </div>
            </div>
          </div>
          <span className="flex items-center justify-end">
            <div className="flex flex-col bg-white px-2 py-1 rounded-md mt-1 text-right">
              <div className="text-black font-black text-sm">
                {"2025.06."}
              </div>
              <div className="text-black font-medium text-xs">
                {"~ 2026.01."}
              </div>
            </div>
          </span>
          <div className="space-y-2 pt-1">
            <div>
              <div>
                <span className="text-lg font-bold">
                  {t("프리랜스 및 개인 개발")}
                </span>
              </div>
              <div>
                <span className="text-sm text-gray-400 font-light">
                  {t("Minty Board | ReactNative | 개인 개발")}
                </span>
              </div>
              <div>
                <span className="text-sm text-gray-400 font-light">
                  {t("2026 Portfolio | React | 개인 개발")}
                </span>
              </div>
              <div>
                <span className="text-sm text-gray-400 font-light">
                  {t("스타라이트 TCG 인터렉티브 튜토리얼 | Unity")}
                </span>
              </div>
            </div>
          </div>
          <span className="flex items-center justify-end">
            <div className="flex bg-white text-black font-black px-2 py-1 rounded-md text-sm mt-1 text-right">
              {"2026.02."}
            </div>
          </span>
          <div className="space-y-2 pt-1">
            <div>
              <span className="text-lg font-bold">{t("일본 (주) 라이트코드 입사")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  if (section === "PROJECT") return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold mb-4 uppercase tracking-widest">
        {"PROJECT"}
      </h2>
      <article className="space-y-4">
        <span className="inline-block bg-white text-black font-bold px-2 py-1 rounded-md text-sm">{t("개인 개발 서비스")}</span>
        <h3 className="text-xl font-bold">{t("DrawState · 초동 확률 계산기")}</h3>
        <p className="text-gray-300 leading-relaxed">
          {t("projectDescription")}
        </p>
        <a href="https://drawstates.win/ko/calculator/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4 text-gray-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          {t("DrawState 사용해 보기")}
        </a>
      </article>
    </div>
  );
  if (section === "CONTACT") return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold mb-4 uppercase tracking-widest">
        {"CONTACT"}
      </h2>
      <a href="mailto:oomooru.dev@gmail.com" className="inline-flex min-h-11 max-w-full items-center gap-3 text-gray-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
        <span aria-hidden="true" className="text-white/40">|</span>
        <span className="min-w-0 break-all">oomooru.dev@gmail.com</span>
      </a>
    </div>
  );
  return null;
}
