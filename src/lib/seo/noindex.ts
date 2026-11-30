import type { Metadata } from "next";

/** 로그인·개인 화면 — 검색에 안 나오게(Search Console Soft 404 방지). 각 경로 layout.tsx 에서 metadata 로 내보낸다 */
export const NOINDEX: Metadata = { robots: { index: false, follow: false } };
