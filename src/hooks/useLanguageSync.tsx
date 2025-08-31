import { useEffect } from 'react';
import { useAuth } from './useAuth';
import { useLanguage } from '@/contexts/LanguageContext';

export const useLanguageSync = () => {
  const { userLanguage, updateUserLanguage } = useAuth();
  const { language, setLanguage } = useLanguage();

  // Sync language with user preference when user logs in
  useEffect(() => {
    if (userLanguage && userLanguage !== language) {
      setLanguage(userLanguage);
    }
  }, [userLanguage, language, setLanguage]);

  // Function to change language and save to user profile if logged in
  const changeLanguage = async (newLanguage: string) => {
    setLanguage(newLanguage as any);
    
    // If user is logged in, save their preference
    if (userLanguage !== null) {
      await updateUserLanguage(newLanguage as any);
    }
  };

  return { changeLanguage };
};


