import { createContext, useContext } from 'react';

export const LocaleContext = createContext('ko');

export function useLocale() {
  return useContext(LocaleContext);
}

export function useCopy() {
  const language = useLocale();
  return (korean, english) => language === 'en' ? english : korean;
}
