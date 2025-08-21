import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string,type:any) => Promise<void>;
  statusChange: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState<string>('en');
  const [statusChange, setStatusChange] = useState<boolean>(false);

  useEffect(() => {
    const loadSettings = async () => {
      const storedLang = await AsyncStorage.getItem('appLanguage');
      const storedStatus = await AsyncStorage.getItem('languageStatusChange');

      if (storedLang) setLanguageState(storedLang);
      if (storedStatus === 'true') setStatusChange(true);
    };

    loadSettings();
  }, []);

  const setLanguage = async (lang: string,type:any) => {
   
    await AsyncStorage.setItem('appLanguage', lang);
    await AsyncStorage.setItem('languageStatusChange', 'true'); // persist change
    setLanguageState(lang);
    setStatusChange(type);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        statusChange,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
