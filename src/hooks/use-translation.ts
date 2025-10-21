"use client";

import { useLanguage } from '@/components/providers/language-provider';
import { content } from '@/lib/content';

export function useTranslation() {
  const { language } = useLanguage();
  return content[language];
}
