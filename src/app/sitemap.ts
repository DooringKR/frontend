import { MetadataRoute } from 'next';

// 검색에 내보낼 공개 화면만. 로그인·장바구니·주문 같은 개인 화면은 빼고 noindex(각 layout.tsx)로 막는다
// 경로는 실제 라우트와 같아야 한다 — 없는 주소를 넣으면 Search Console 에 404 로 잡힌다
const CATEGORY_PAGES: Record<string, string[]> = {
    door: ['color', 'flap', 'drawer', 'standard'],
    cabinet: ['color', 'flap', 'drawer', 'open', 'lower', 'upper', 'tall'],
    finish: ['color', 'ep', 'galle', 'molding'],
    hardware: ['hinge', 'rail', 'piece'],
    accessory: ['cooktop', 'hood', 'sinkbowl'],
};

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://as.barogagu.com';
    const lastModified = new Date();

    const staticPages: MetadataRoute.Sitemap = [
        { url: `${baseUrl}/`, lastModified, changeFrequency: 'daily', priority: 1.0 },
        { url: `${baseUrl}/address-check`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
        { url: `${baseUrl}/customer-service/license`, lastModified, changeFrequency: 'weekly', priority: 0.6 },
    ];

    const productPages: MetadataRoute.Sitemap = Object.entries(CATEGORY_PAGES).flatMap(([category, subs]) => [
        { url: `${baseUrl}/${category}`, lastModified, changeFrequency: 'weekly' as const, priority: 0.9 },
        ...subs.map((sub) => ({
            url: `${baseUrl}/${category}/${sub}`,
            lastModified,
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        })),
    ]);

    return [...staticPages, ...productPages];
}
