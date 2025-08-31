# Language Selection Feature

This feature adds multi-language support to the Aura Capturify application, allowing users to select from English, Khmer (ភាសាខ្មែរ), or Nepali (नेपाली) at the beginning of their user journey.

## Features

- **Language Selection Screen**: Users are presented with a language selection screen when they first visit the application
- **Three Supported Languages**: 
  - English (🇺🇸)
  - Khmer (🇰🇭) 
  - Nepali (🇳🇵)
- **Automatic Translation**: All text throughout the application is automatically translated based on the selected language
- **Persistent Language**: Selected language is maintained throughout the user session

## How It Works

1. **Initial Flow**: When users first visit the app, they are automatically redirected to `/language`
2. **Language Selection**: Users can choose their preferred language from the three options
3. **Continue**: After selecting a language, users click "Continue" to proceed to authentication
4. **Translated Experience**: The entire application interface is displayed in the selected language

## Implementation Details

### Components Added
- `LanguageSelector.tsx` - The main language selection interface
- `LanguageContext.tsx` - Context provider for language state and translations
- `AppRedirect.tsx` - Handles automatic routing to language selector

### Files Modified
- `App.tsx` - Added language provider and new routes
- `Auth.tsx` - Updated to use translations
- `Index.tsx` - Updated to use translations  
- `ProjectPortal.tsx` - Updated to use translations
- `Header.tsx` - Updated to use translations
- `NoteTypeSelector.tsx` - Updated to use translations
- `NoteInput.tsx` - Updated to use translations

### Translation Keys
The application uses a centralized translation system with keys for:
- Authentication forms and messages
- Project portal interface
- Notes functionality
- Common UI elements
- Language selection interface

## Usage

### For Users
1. Visit the application
2. Select your preferred language from the three options
3. Click "Continue" to proceed
4. All text will be displayed in your selected language

### For Developers
To add new translatable text:
1. Add the translation key and text to the `translations` object in `LanguageContext.tsx`
2. Use the `useLanguage()` hook in your component
3. Call `t('your.translation.key')` to get the translated text

Example:
```tsx
import { useLanguage } from '@/contexts/LanguageContext';

const MyComponent = () => {
  const { t } = useLanguage();
  
  return <h1>{t('my.title')}</h1>;
};
```

## Technical Architecture

- **Context API**: Uses React Context for global language state management
- **Type Safety**: Full TypeScript support with proper typing for language codes
- **Performance**: Translations are loaded once and cached in memory
- **Routing**: Integrated with React Router for seamless navigation flow

## Supported Languages

### English (en)
- Default language
- Full support for all features

### Khmer (km) 
- ភាសាខ្មែរ
- Complete translation of all interface elements
- Proper Unicode support for Khmer script

### Nepali (ne)
- नेपाली
- Complete translation of all interface elements  
- Proper Unicode support for Devanagari script

## Future Enhancements

- Language persistence across browser sessions
- Additional language support
- RTL language support
- Dynamic language switching without page reload
- User preference storage in database
