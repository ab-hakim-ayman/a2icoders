"use client";

import { useTranslations } from "next-intl";

interface I18nProps {
  children: string;
}

export default function I18n({ children }: I18nProps) {
  try {
    const t = useTranslations();

    const safeKey = children.replace(/\./g, "");
    return <>{t(safeKey)}</>;
  } catch (error) {
    return <>{children}</>;
  }
}
