import type { Metadata } from "next";
import "../globals.css";
import { content } from "@/lib/content";
import { locales, type Locale } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const c = content[lang as Locale];
  return {
    title: c.meta.title,
    description: c.meta.description,
    openGraph: { title: c.meta.title, description: c.meta.description, type: "website" },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
