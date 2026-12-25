import React, { createContext, useContext, useState } from "react";

export type Language = "en" | "id";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (en: string, id: string) => string;
  heroDark: boolean;
  toggleHeroSurface: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLang] = useState<Language>("en");
  const [heroDark, setHeroDark] = useState<boolean>(false);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "id" : "en"));
  const toggleHeroSurface = () => setHeroDark((prev) => !prev);
  const t = (en: string, id: string) => (lang === "en" ? en : id);

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggleLang, t, heroDark, toggleHeroSurface }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
