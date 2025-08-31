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
    'portal.welcome.message': 'Welcome to {projectName}',
    'portal.welcome.description': 'Your project portal is ready. Use the sign out button above when you\'re done.',
    'signout.button': 'Sign Out',
    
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
    
    // Admin Panel
    'admin.title': 'Admin Panel',
    'admin.description': 'Manage user roles, permissions, and view event metrics',
    'admin.users.title': 'User Management',
    'admin.users.description': 'View and manage user roles. Only admins can promote users to admin status.',
    'admin.events.title': 'Event Dashboard',
    'admin.events.description': 'View comprehensive metrics and impact data for events',
    
    // Event Dashboard
    'events.selection.title': 'Event Selection',
    'events.selection.description': 'Choose an event to view metrics and photos',
    'events.select.placeholder': 'Choose an event',
    'events.custom.date': 'Custom Date',
    'events.month.label': 'Month',
    'events.year.label': 'Year',
    'events.photos.title': 'Event Photos',
    'events.photos.description': 'Photos from {month} {year} event',
    'events.no.photos': 'No photos available for this event',
    'events.photos.format': 'Photos would be named in MMYYYY format (e.g., 012024)',
    'events.view.photo': 'View Photo',
    
    // Event Metrics
    'metrics.individuals.reached': 'Individuals Reached',
    'metrics.individuals.reached.desc': 'Total people impacted',
    'metrics.prevention.scholarships': 'Prevention Scholarships/Kits',
    'metrics.prevention.scholarships.desc': 'Distributed to communities',
    'metrics.schools.reached': 'Schools Reached',
    'metrics.schools.reached.desc': 'With prevention resources',
    'metrics.communities.engaged': 'Communities Engaged',
    'metrics.communities.engaged.desc': 'Active participation',
    'metrics.makwa.leaders': 'Makwa Community Leaders Trained',
    'metrics.safe.schooling': 'Safe Schooling Support',
    'metrics.university.scholarships': 'University Scholarships',
    'metrics.vocational.training': 'Vocational Training Center',
    'metrics.trauma.care': 'Trauma-Informed Care',
    'metrics.safe.homes': 'Safe Homes Occupancy',
    'metrics.new.survivors': 'New Survivors Welcomed',
    'metrics.trauma.staff': 'Trauma Care Staff',
    'metrics.total.staff': 'Total Staff',
    'metrics.counselling': 'Counselling Support',
    'metrics.financial.assistance': 'Financial Assistance Packages',
    'metrics.family.reintegration': 'Family Reintegration',
    'metrics.repatriated': 'Repatriated Individuals',
    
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
    'portal.welcome.message': 'សូមស្វាគមន៍មកកាន់ {projectName}',
    'portal.welcome.description': 'ផ្លូវការគម្រោងរបស់អ្នករួចរាល់។ ប្រើប្រាស់ប៊ូតុងចុះចេញខាងលើនៅពេលអ្នកបញ្ចប់។',
    'signout.button': 'ចុះចេញ',
    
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
    
    // Admin Panel
    'admin.title': 'ផ្ទាំងគ្រប់គ្រង',
    'admin.description': 'គ្រប់គ្រងតួនាទីអ្នកប្រើប្រាស់ ការអនុញ្ញាត និងមើលចំណុចវាស់វែងព្រឹត្តិការណ៍',
    'admin.users.title': 'ការគ្រប់គ្រងអ្នកប្រើប្រាស់',
    'admin.users.description': 'មើល និងគ្រប់គ្រងតួនាទីអ្នកប្រើប្រាស់។ មានតែអ្នកគ្រប់គ្រងទេដែលអាចដំឡើងអ្នកប្រើប្រាស់ជាអ្នកគ្រប់គ្រង។',
    'admin.events.title': 'ផ្ទាំងគ្រប់គ្រងព្រឹត្តិការណ៍',
    'admin.events.description': 'មើលចំណុចវាស់វែង និងទិន្នន័យផលប៉ះពាល់គ្រប់ជ្រុងជ្រោយសម្រាប់ព្រឹត្តិការណ៍',
    
    // Event Dashboard
    'events.selection.title': 'ការជ្រើសរើសព្រឹត្តិការណ៍',
    'events.selection.description': 'ជ្រើសរើសព្រឹត្តិការណ៍ដើម្បីមើលចំណុចវាស់វែង និងរូបថត',
    'events.select.placeholder': 'ជ្រើសរើសព្រឹត្តិការណ៍',
    'events.custom.date': 'កាលបរិច្ឆេទផ្ទាល់ខ្លួន',
    'events.month.label': 'ខែ',
    'events.year.label': 'ឆ្នាំ',
    'events.photos.title': 'រូបថតព្រឹត្តិការណ៍',
    'events.photos.description': 'រូបថតពីព្រឹត្តិការណ៍ {month} {year}',
    'events.no.photos': 'គ្មានរូបថតដែលអាចប្រើបានសម្រាប់ព្រឹត្តិការណ៍នេះ',
    'events.photos.format': 'រូបថតនឹងត្រូវបានដាក់ឈ្មោះក្នុងទម្រង់ MMYYYY (ឧ. 012024)',
    'events.view.photo': 'មើលរូបថត',
    
    // Event Metrics
    'metrics.individuals.reached': 'អ្នកដែលបានទៅដល់',
    'metrics.individuals.reached.desc': 'អ្នកដែលបានផលប៉ះពាល់សរុប',
    'metrics.prevention.scholarships': 'អាហារូបករណ៍/ឧបករណ៍ការពារ',
    'metrics.prevention.scholarships.desc': 'បានចែកចាយទៅកាន់សហគមន៍',
    'metrics.schools.reached': 'សាលាដែលបានទៅដល់',
    'metrics.schools.reached.desc': 'ជាមួយធនធានការពារ',
    'metrics.communities.engaged': 'សហគមន៍ដែលបានចូលរួម',
    'metrics.communities.engaged.desc': 'ការចូលរួមសកម្ម',
    'metrics.makwa.leaders': 'អ្នកដឹកនាំសហគមន៍ Makwa ដែលបានបណ្តុះបណ្តាល',
    'metrics.safe.schooling': 'ការគាំទ្រការសិក្សាសុវត្ថិភាព',
    'metrics.university.scholarships': 'អាហារូបករណ៍សាកលវិទ្យាល័យ',
    'metrics.vocational.training': 'មជ្ឈមណ្ឌលបណ្តុះបណ្តាលវិជ្ជាជីវៈ',
    'metrics.trauma.care': 'ការថែទាំដែលដឹងអំពីភាពឈឺចាប់',
    'metrics.safe.homes': 'ការកាន់កាប់ផ្ទះសុវត្ថិភាព',
    'metrics.new.survivors': 'អ្នករស់រាន់ថ្មីដែលបានទទួលផ្តល់ជម្រក',
    'metrics.trauma.staff': 'បុគ្គលិកថែទាំភាពឈឺចាប់',
    'metrics.total.staff': 'បុគ្គលិកសរុប',
    'metrics.counselling': 'ការគាំទ្រការណែនាំ',
    'metrics.financial.assistance': 'កញ្ចប់ជំនួយហិរញ្ញវត្ថុ',
    'metrics.family.reintegration': 'ការតភ្ជាប់គ្រួសារឡើងវិញ',
    'metrics.repatriated': 'អ្នកដែលបានត្រឡប់ទៅប្រទេសដើម',
    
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
    'portal.welcome.message': '{projectName} मा स्वागत छ',
    'portal.welcome.description': 'आफ्नो प्रोजेक्ट पोर्टल तयार छ। जब तपाईंले सक्नुभयो तब माथिको साइन आउट बटन प्रयोग गर्नुहोस्।',
    'signout.button': 'साइन आउट',
    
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
    
    // Admin Panel
    'admin.title': 'प्रशासक पैनल',
    'admin.description': 'प्रयोगकर्ता भूमिकाहरू, अनुमतिहरू व्यवस्थापन गर्नुहोस् र कार्यक्रम मेट्रिक्स हेर्नुहोस्',
    'admin.users.title': 'प्रयोगकर्ता व्यवस्थापन',
    'admin.users.description': 'प्रयोगकर्ता भूमिकाहरू हेर्नुहोस् र व्यवस्थापन गर्नुहोस्। मात्र प्रशासकहरूले प्रयोगकर्ताहरूलाई प्रशासक स्थितिमा पदोन्नति गर्न सक्छन्।',
    'admin.events.title': 'कार्यक्रम ड्यासबोर्ड',
    'admin.events.description': 'कार्यक्रमहरूको लागि व्यापक मेट्रिक्स र प्रभाव डाटा हेर्नुहोस्',
    
    // Event Dashboard
    'events.selection.title': 'कार्यक्रम छनौट',
    'events.selection.description': 'मेट्रिक्स र फोटोहरू हेर्न कार्यक्रम छान्नुहोस्',
    'events.select.placeholder': 'कार्यक्रम छान्नुहोस्',
    'events.custom.date': 'कस्टम मिति',
    'events.month.label': 'महिना',
    'events.year.label': 'वर्ष',
    'events.photos.title': 'कार्यक्रम फोटोहरू',
    'events.photos.description': '{month} {year} कार्यक्रमबाट फोटोहरू',
    'events.no.photos': 'यो कार्यक्रमको लागि कुनै फोटो उपलब्ध छैन',
    'events.photos.format': 'फोटोहरू MMYYYY फारमेटमा नामकरण गरिनेछन् (जस्तै 012024)',
    'events.view.photo': 'फोटो हेर्नुहोस्',
    
    // Event Metrics
    'metrics.individuals.reached': 'पुगेका व्यक्तिहरू',
    'metrics.individuals.reached.desc': 'कुल प्रभावित व्यक्तिहरू',
    'metrics.prevention.scholarships': 'रोकथाम छात्रवृत्ति/किटहरू',
    'metrics.prevention.scholarships.desc': 'समुदायहरूलाई वितरण गरिएको',
    'metrics.schools.reached': 'पुगेका विद्यालयहरू',
    'metrics.schools.reached.desc': 'रोकथाम स्रोतहरूसँग',
    'metrics.communities.engaged': 'सहभागी समुदायहरू',
    'metrics.communities.engaged.desc': 'सक्रिय सहभागिता',
    'metrics.makwa.leaders': 'तालिम प्राप्त Makwa समुदाय नेताहरू',
    'metrics.safe.schooling': 'सुरक्षित शिक्षा समर्थन',
    'metrics.university.scholarships': 'विश्वविद्यालय छात्रवृत्तिहरू',
    'metrics.vocational.training': 'व्यावसायिक प्रशिक्षण केन्द्र',
    'metrics.trauma.care': 'आघात-जानकारी देखभाल',
    'metrics.safe.homes': 'सुरक्षित घरहरूको कब्जा',
    'metrics.new.survivors': 'स्वागत गरिएका नयाँ बचेकाहरू',
    'metrics.trauma.staff': 'आघात देखभाल कर्मचारीहरू',
    'metrics.total.staff': 'कुल कर्मचारीहरू',
    'metrics.counselling': 'परामर्श समर्थन',
    'metrics.financial.assistance': 'आर्थिक सहायता प्याकेजहरू',
    'metrics.family.reintegration': 'परिवार पुनर्एकीकरण',
    'metrics.repatriated': 'पुनर्प्रत्यावर्तन गरिएका व्यक्तिहरू',
    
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
