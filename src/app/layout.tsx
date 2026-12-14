import type { Metadata, Viewport } from "next";

import { isMaintenanceMode } from "@/lib/utils";

import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

import ReloadOnUpdate from "./(client-helpers)/reload-on-update";

export const metadata: Metadata = {
  title: "바로키친 AS",
  description: "가구 문짝 ∙ 가구 마감재 ∙ 부분장 ∙ 가구 부속 ∙ 가구 하드웨어 | 모바일로 쉽고 편리하게 주문하고, 정확한 맞춤 가구를 오늘배송 받으세요.",
  icons: {
    icon: "/favicon.svg",
    apple: "/img/logo-192x192.png",
  },
  manifest: "/manifest.json",
  // iOS 「홈 화면에 추가」 이름 — 없으면 페이지 제목을 쓴다
  appleWebApp: { title: "바로키친 AS" },
  applicationName: "바로키친 AS",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 점검 모드 체크
  if (isMaintenanceMode()) {
    return (
      <html lang="ko">
        <head>
          <title>서비스 점검 중 - 바로키친 AS</title>
          <meta name="description" content="서비스 점검 중입니다. 잠시 후 다시 이용해주세요." />
        </head>
        <body className="min-h-screen bg-gray-100">
          <div className="mx-auto min-h-screen max-w-[460px] bg-white shadow-[0_0_20px_0_rgba(3,7,18,0.10)]">
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">서비스 점검 중</h1>
              <p className="text-heading text-gray-600 mb-8">15분 후 재접속 부탁드립니다.</p>
              <div className="text-label text-gray-500">바로키친 AS 팀</div>
            </div>
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang="ko">
      <head>
        <title>바로키친 AS: 현장에서 필요한 가구, 오늘배송</title>
        <meta name="google-site-verification" content="ZV1WAsAAkTcqy3EbtsBAWVsxBDz_6ff2pNqQ8jAzHrE" />
        <meta name="naver-site-verification" content="188c9c116cb55c8e512a401b3542a85820470369" />
        <meta name="title" content="바로키친 AS: 현장에서 필요한 가구, 오늘배송" />
        <meta name="description" content="가구 문짝 ∙ 가구 마감재 ∙ 부분장 ∙ 가구 부속 ∙ 가구 하드웨어 | 모바일로 쉽고 편리하게 주문하고, 정확한 맞춤 가구를 오늘배송 받으세요." />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://as.barogagu.com/" />
        <meta property="og:title" content="바로키친 AS: 현장에서 필요한 가구, 오늘배송" />
        <meta property="og:description" content="가구 문짝 ∙ 가구 마감재 ∙ 부분장 ∙ 가구 부속 ∙ 가구 하드웨어 | 모바일로 쉽고 편리하게 주문하고, 정확한 맞춤 가구를 오늘배송 받으세요." />
        <meta property="og:image" content="https://as.barogagu.com/og-barokitchen-as.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="600" />
        <meta property="og:image:alt" content="바로키친 AS - 현장에서 필요한 가구, 오늘배송" />
        <meta property="og:site_name" content="바로키친 AS" />
        <meta property="og:locale" content="ko_KR" />
        <meta property="og:locale:alternate" content="en_US" />

        {/* 카카오톡 최적화 태그 */}
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:secure_url" content="https://as.barogagu.com/og-barokitchen-as.png" />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://as.barogagu.com/" />
        <meta property="twitter:title" content="바로키친 AS: 현장에서 필요한 가구, 오늘배송" />
        <meta property="twitter:description" content="가구 문짝 ∙ 가구 마감재 ∙ 부분장 ∙ 가구 부속 ∙ 가구 하드웨어 | 모바일로 쉽고 편리하게 주문하고, 정확한 맞춤 가구를 오늘배송 받으세요." />
        <meta property="twitter:image" content="https://as.barogagu.com/og-barokitchen-as.png" />


        {/* Pretendard 폰트 preload */}
        <link
          rel="preload"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css"
          as="style"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css"
        />

        {/* Amplitude 스크립트 */}
        <script src="https://cdn.amplitude.com/script/1c3c986b6f0e608a2b6d193d238e06c4.js"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // 카카오 로그인 콜백 주소(#access_token=…&provider_refresh_token=…)가 Amplitude 로 가지 않게(2026-12-14):
              // 주소에 토큰이 있으면 수집을 끈 채(optOut) 시작하고, 로그인 처리(Supabase)가 주소를 정리한 뒤 다시 켠다.
              // init 을 미루면 로더가 기본값으로 스스로 init 해 버려서 init 은 바로 부른다.
              var hasToken = function () { return /(access|refresh)_token=/.test(location.hash); };
              var tokenOnLoad = hasToken();
              // 다음 페이지의 Previous Page Location 은 sessionStorage AMP_URL_INFO 에서 오므로 저장할 때 # 뒤를 뗀다
              var setItem = Storage.prototype.setItem;
              Storage.prototype.setItem = function (k, v) {
                if (k === 'AMP_URL_INFO' && typeof v === 'string') v = v.replace(/#[^"]*/g, '');
                return setItem.call(this, k, v);
              };
              window.amplitude.add(window.sessionReplay.plugin({sampleRate: 1}));
              window.amplitude.init('1c3c986b6f0e608a2b6d193d238e06c4', {
                optOut: tokenOnLoad,
                fetchRemoteConfig: true,
                autocapture: {
                  attribution: true,
                  fileDownloads: true,
                  formInteractions: true,
                  pageViews: true,
                  sessions: true,
                  elementInteractions: true,
                  networkTracking: true,
                  webVitals: true,
                  frustrationInteractions: true
                }
              });
              if (tokenOnLoad) {
                var n = 0;
                var t = setInterval(function () {
                  if (hasToken() && ++n < 25) return;
                  clearInterval(t);
                  if (hasToken()) history.replaceState(history.state, '', location.pathname + location.search);
                  window.amplitude.setOptOut(false);
                }, 200);
              }
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-gray-100">
        <div className="mx-auto min-h-screen max-w-[460px] bg-white shadow-[0_0_20px_0_rgba(3,7,18,0.10)]">{children}</div>
        {/* 우측 하단 고정 버튼 */}
        {/* 잠깐 뜨는 결과(성공만) — 실패는 누른 자리 옆(ActionError) */}
        <Toaster position="top-center" />
        {/* 새 버전이 깔리면 한 번 새로고침(열려 있던 휴대폰에 옛 화면이 남지 않게) */}
        <ReloadOnUpdate />
      </body>
    </html>
  );
}

export default RootLayout;
