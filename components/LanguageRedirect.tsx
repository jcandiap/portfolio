"use client";

import { useEffect } from "react";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Sends visitors to /es/ or /en/ based on their browser language.
export default function LanguageRedirect() {
  useEffect(() => {
    const lang = navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
    window.location.replace(`${base}/${lang}/`);
  }, []);
  return (
    <main className="flex min-h-screen items-center justify-center gap-4">
      <a className="underline" href={`${base}/en/`}>English</a>
      <a className="underline" href={`${base}/es/`}>Español</a>
    </main>
  );
}
