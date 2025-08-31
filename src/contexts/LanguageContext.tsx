import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'km' | 'ne';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation data
const translations = {
  en: {
    // Auth page
    'welcome.title': 'Welcome to Aura',
    'welcome.subtitle': 'Sign in to your account or create a new one',
    'signin.title': 'Sign In',
    'signin.subtitle': 'Enter your credentials to access your account',
    'signup.title': 'Sign Up',
    'signup.subtitle': 'Create a new account to get started',
    'email.label': 'Email',
    'email.placeholder': 'Enter your email',
    'password.label': 'Password',
    'password.placeholder': 'Enter your password',
    'confirmPassword.label': 'Confirm Password',
    'confirmPassword.placeholder': 'Confirm your password',
    'signin.button': 'Sign In',
    'signup.button': 'Sign Up',
    'signin.tab': 'Sign In',
    'signup.tab': 'Sign Up',
    'language.label': 'Preferred Language',
    'language.help': 'Choose your preferred language for the application',
    
    // Project Portal
    'project.name': 'Aura',
    'user.name': 'Aura',
    'portal.welcome': 'Welcome to your project portal',
    'portal.description': 'Manage your notes and capture your ideas',
    'portal.viewNotes': 'View Notes',
    
    // Notes
    'notes.title': 'Notes',
    'notes.backToPortal': 'Back to Portal',
    'notes.save': 'Save Note',
    'notes.type.text': 'Text',
    'notes.type.voice': 'Voice',
    'notes.type.photo': 'Photo',
    'notes.type.video': 'Video',
    'notes.input.placeholder': 'Type your note here...',
    'notes.input.record': 'Record Voice',
    'notes.input.stop': 'Stop Recording',
    'notes.input.capture': 'Capture Photo',
    'notes.input.video': 'Record Video',
    
    // Language Selector
    'language.select': 'Select Language',
    'language.description': 'Choose your preferred language to continue',
    'language.change': 'Change Language',
    'language.current': 'Current Language',
    'language.english': 'English',
    'language.khmer': 'ភាសាខ្មែរ',
    'language.nepali': 'नेपाली',
    'language.continue': 'Continue',
    
    // Common
    'loading': 'Loading...',
    'error': 'Error',
    'success': 'Success',
  },
  km: {
    // Auth page
    'welcome.title': 'សូមស្វាគមន៍មកកាន់ Aura',
    'welcome.subtitle': 'ចូលទៅក្នុងគណនីរបស់អ្នក ឬបង្កើតគណនីថ្មី',
    'signin.title': 'ចូល',
    'signin.subtitle': 'បញ្ចូលព័ត៌មានបញ្ជាក់អត្តសញ្ញាណកម្មដើម្បីចូលប្រើគណនី',
    'signup.title': 'ចុះឈ្មោះ',
    'signup.subtitle': 'បង្កើតគណនីថ្មីដើម្បីចាប់ផ្តើម',
    'email.label': 'អ៊ីមែល',
    'email.placeholder': 'បញ្ចូលអ៊ីមែលរបស់អ្នក',
    'password.label': 'ពាក្យសម្ងាត់',
    'password.placeholder': 'បញ្ចូលពាក្យសម្ងាត់របស់អ្នក',
    'confirmPassword.label': 'បញ្ជាក់ពាក្យសម្ងាត់',
    'confirmPassword.placeholder': 'បញ្ជាក់ពាក្យសម្ងាត់របស់អ្នក',
    'signin.button': 'ចូល',
    'signup.button': 'ចុះឈ្មោះ',
    'signin.tab': 'ចូល',
    'signup.tab': 'ចុះឈ្មោះ',
    'language.label': 'ភាសាដែលចូលចិត្ត',
    'language.help': 'ជ្រើសរើសភាសាដែលអ្នកចូលចិត្តសម្រាប់កម្មវិធី',
    
    // Project Portal
    'project.name': 'Aura',
    'user.name': 'Aura',
    'portal.welcome': 'សូមស្វាគមន៍មកកាន់ផ្លូវការគម្រោងរបស់អ្នក',
    'portal.description': 'គ្រប់គ្រងកំណត់ត្រានិងចាប់យកគំនិតរបស់អ្នក',
    'portal.viewNotes': 'មើលកំណត់ត្រា',
    
    // Notes
    'notes.title': 'កំណត់ត្រា',
    'notes.backToPortal': 'ត្រឡប់ទៅផ្លូវការ',
    'notes.save': 'រក្សាទុកកំណត់ត្រា',
    'notes.type.text': 'អត្ថបទ',
    'notes.type.voice': 'សំឡេង',
    'notes.type.photo': 'រូបថត',
    'notes.type.video': 'វីដេអូ',
    'notes.input.placeholder': 'វាយបញ្ចូលកំណត់ត្រារបស់អ្នកនៅទីនេះ...',
    'notes.input.record': 'ថតសំឡេង',
    'notes.input.stop': 'បញ្ឈប់ការថត',
    'notes.input.capture': 'ចាប់យករូបថត',
    'notes.input.video': 'ថតវីដេអូ',
    
    // Language Selector
    'language.select': 'ជ្រើសរើសភាសា',
    'language.description': 'ជ្រើសរើសភាសាដែលអ្នកចូលចិត្តដើម្បីបន្ត',
    'language.change': 'ប្តូរភាសា',
    'language.current': 'ភាសាបច្ចុប្បន្ន',
    'language.english': 'English',
    'language.khmer': 'ភាសាខ្មែរ',
    'language.nepali': 'नेपाली',
    'language.continue': 'បន្ត',
    
    // Common
    'loading': 'កំពុងផ្ទុក...',
    'error': 'កំហុស',
    'success': 'ជោគជ័យ',
  },
  ne: {
    // Auth page
    'welcome.title': 'Aura मा स्वागत छ',
    'welcome.subtitle': 'आफ्नो खातामा साइन इन गर्नुहोस् वा नयाँ खाता सिर्जना गर्नुहोस्',
    'signin.title': 'साइन इन',
    'signin.subtitle': 'आफ्नो खातामा पहुँच गर्न आफ्नो प्रमाणहरू प्रविष्ट गर्नुहोस्',
    'signup.title': 'साइन अप',
    'signup.subtitle': 'सुरु गर्न नयाँ खाता सिर्जना गर्नुहोस्',
    'email.label': 'इमेल',
    'email.placeholder': 'आफ्नो इमेल प्रविष्ट गर्नुहोस्',
    'password.label': 'पासवर्ड',
    'password.placeholder': 'आफ्नो पासवर्ड प्रविष्ट गर्नुहोस्',
    'confirmPassword.label': 'पासवर्ड पुष्टि गर्नुहोस्',
    'password.placeholder': 'आफ्नो पासवर्ड पुष्टि गर्नुहोस्',
    'signin.button': 'साइन इन',
    'signup.button': 'साइन अप',
    'signin.tab': 'साइन इन',
    'signup.tab': 'साइन अप',
    'language.label': 'मनपर्ने भाषा',
    'language.help': 'अनुप्रयोगको लागि आफ्नो मनपर्ने भाषा छान्नुहोस्',
    
    // Project Portal
    'project.name': 'Aura',
    'user.name': 'Aura',
    'portal.welcome': 'आफ्नो प्रोजेक्ट पोर्टलमा स्वागत छ',
    'portal.description': 'आफ्ना नोटहरू व्यवस्थापन गर्नुहोस् र आफ्ना विचारहरू क्याप्चर गर्नुहोस्',
    'portal.viewNotes': 'नोटहरू हेर्नुहोस्',
    
    // Notes
    'notes.title': 'नोटहरू',
    'notes.backToPortal': 'पोर्टलमा फिर्ता जानुहोस्',
    'notes.save': 'नोट सेभ गर्नुहोस्',
    'notes.type.text': 'टेक्स्ट',
    'notes.type.voice': 'आवाज',
    'notes.type.photo': 'फोटो',
    'notes.type.video': 'भिडियो',
    'notes.input.placeholder': 'आफ्नो नोट यहाँ टाइप गर्नुहोस्...',
    'notes.input.record': 'आवाज रेकर्ड गर्नुहोस्',
    'notes.input.stop': 'रेकर्डिङ रोक्नुहोस्',
    'notes.input.capture': 'फोटो क्याप्चर गर्नुहोस्',
    'notes.input.video': 'भिडियो रेकर्ड गर्नुहोस्',
    
    // Language Selector
    'language.select': 'भाषा छान्नुहोस्',
    'language.description': 'जारी राख्न आफ्नो मनपर्ने भाषा छान्नुहोस्',
    'language.change': 'भाषा परिवर्तन गर्नुहोस्',
    'language.current': 'हालको भाषा',
    'language.english': 'English',
    'language.khmer': 'ភាសាខ្មែរ',
    'language.nepali': 'नेपाली',
    'language.continue': 'जारी राख्नुहोस्',
    
    // Common
    'loading': 'लोड हुँदैछ...',
    'error': 'त्रुटि',
    'success': 'सफल',
  },
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage, 
      t 
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
