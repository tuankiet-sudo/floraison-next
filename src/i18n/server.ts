import { cookies } from "next/headers";

const dictionaries = {
  vi: () => import('./vi.json').then((module) => module.default),
  en: () => import('./en.json').then((module) => module.default),
};

export const getLocale = async () => {
  const cookieStore = await cookies();
  const locale = cookieStore.get("NEXT_LOCALE")?.value as "vi" | "en";
  return locale === "en" ? "en" : "vi"; // default to vi
};

export const getDictionary = async () => {
  const locale = await getLocale();
  return dictionaries[locale]();
};
