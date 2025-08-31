import React, { ReactNode } from 'react';
import { useLanguageSync } from '@/hooks/useLanguageSync';

interface LanguageSyncWrapperProps {
  children: ReactNode;
}

export const LanguageSyncWrapper: React.FC<LanguageSyncWrapperProps> = ({ children }) => {
  // This component uses the useLanguageSync hook to handle language synchronization
  // between the auth system and language context
  useLanguageSync();
  
  return <>{children}</>;
};


