import { content } from "@/lib/content";
import type { Locale } from "@/lib/site";
import Portfolio from "@/components/Portfolio";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <Portfolio lang={lang as Locale} c={content[lang as Locale]} />;
}
