import { NOINDEX } from "@/lib/seo/noindex";

export const metadata = NOINDEX;

export default function NoIndexLayout({ children }: { children: React.ReactNode }) {
    return children;
}
