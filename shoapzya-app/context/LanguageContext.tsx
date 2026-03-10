import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { storage } from '../utils/storage';

type Language = 'English' | 'Hindi' | 'Gujarati';

interface LanguageContextType {
    selectedLanguage: Language;
    changeLanguage: (language: Language) => Promise<void>;
    t: (key: string) => string;
    languages: { label: string; value: Language }[];
}

const LanguageContext = createContext<LanguageContextType | null>(null);

const STORAGE_KEY = '@shopzy_language';
const DEFAULT_LANGUAGE: Language = 'English';

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
    const [selectedLanguage, setSelectedLanguage] = useState<Language>(DEFAULT_LANGUAGE);

    useEffect(() => {
        loadSavedLanguage();
    }, []);

    const loadSavedLanguage = async () => {
        try {
            const savedLanguage = await storage.getItem(STORAGE_KEY);
            if (savedLanguage && (savedLanguage === 'English' || savedLanguage === 'Hindi' || savedLanguage === 'Gujarati')) {
                setSelectedLanguage(savedLanguage as Language);
            }
        } catch (error) {
            console.error('Error loading saved language:', error);
        }
    };

    const changeLanguage = useCallback(async (language: Language) => {
        try {
            setSelectedLanguage(language);
            await storage.setItem(STORAGE_KEY, language);
        } catch (error) {
            console.error('Error saving language:', error);
        }
    }, []);

    const translations: Record<Language, Record<string, string>> = {
        English: {
            selectLanguage: 'SELECT LANGUAGE',
            enterMobileNumber: 'Enter your mobile number',
            continue: 'Continue',
            termsAndPrivacy: 'By continuing, you agree to our Terms of Service & Privacy Policy',
            appTitle: 'ShopZy',
            appSubtitle: 'Discover nearby fashion stores & exclusive offers',
            openNow: 'Open Now',
            maxDiscount: 'Maximum Discount',
            nearest: 'Nearest Shops',
            traditional: 'Traditional Wear',
            western: 'Western Wear',
            trending: 'Trending',
            newStock: 'New Stock',
            location: 'Location',
            searchPlaceholder: 'Search for shops or products...',
            home: 'Home',
            explore: 'Explore',
            favorites: 'Favorites',
            profile: 'Profile',
            featuredShops: 'Featured Shops',
            seeAll: 'See All',
        },
        Hindi: {
            selectLanguage: 'भाषा चुनें',
            enterMobileNumber: 'अपना मोबाइल नंबर दर्ज करें',
            continue: 'जारी रखें',
            termsAndPrivacy: 'जारी रखने के लिए, आप हमारी सेवा की शर्तों और गोपनीयता नीति से सहमत हैं',
            appTitle: 'ShopZy',
            appSubtitle: 'आस-पास के फैशन स्टोर और विशेष ऑफर खोजें',
            openNow: 'अभी खुला है',
            maxDiscount: 'अधिकतम छूट',
            nearest: 'नजदीकी दुकानें',
            traditional: 'पारंपरिक पहनावा',
            western: 'पश्चिमी पहनावा',
            trending: 'ट्रेंडिंग',
            newStock: 'नया स्टॉक',
            location: 'स्थान',
            searchPlaceholder: 'दुकानों या उत्पादों की खोज करें...',
            home: 'होम',
            explore: 'खोज',
            favorites: 'पसंदीदा',
            profile: 'प्रोफ़ाइल',
            featuredShops: 'विशेष दुकानें',
            seeAll: 'सभी देखें',
        },
        Gujarati: {
            selectLanguage: 'ભાષા પસંદ કરો',
            enterMobileNumber: 'તમારો મોબાઇલ નંબર દાખલ કરો',
            continue: 'ચાલુ રાખો',
            termsAndPrivacy: 'ચાલુ રાખવા માટે, તમે અમારી સેવાની શરતો અને ગોપનીયતા નીતિ સાથે સહમત છો',
            appTitle: 'ShopZy',
            appSubtitle: 'નજીકના ફેશન સ્ટોર્સ અને વિશેષ ઓફર્સ શોધો',
            openNow: 'હવે ખુલ્લું છે',
            maxDiscount: 'મહત્તમ ડિસ્કાઉન્ટ',
            nearest: 'નજીકની દુકાનો',
            traditional: 'પરંપરાગત પહેરવેશ',
            western: 'પશ્ચિમી પહેરવેશ',
            trending: 'ટ્રેન્ડિંગ',
            newStock: 'નવો સ્ટોક',
            location: 'સ્થાન',
            searchPlaceholder: 'દુકાનો અથવા ઉત્પાદનો માટે શોધો...',
            home: 'હોમ',
            explore: 'શોધ',
            favorites: 'મનપસંદ',
            profile: 'પ્રોફાઇલ',
            featuredShops: 'વિશેષ દુકાનો',
            seeAll: 'બધું જુઓ',
        },
    };

    const t = useCallback((key: string) => {
        return translations[selectedLanguage]?.[key] || translations['English']?.[key] || key;
    }, [selectedLanguage]);

    const value = {
        selectedLanguage,
        changeLanguage,
        t,
        languages: [
            { label: 'English', value: 'English' as const },
            { label: 'हिंदी', value: 'Hindi' as const },
            { label: 'ગુજરાતી', value: 'Gujarati' as const },
        ]
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};
