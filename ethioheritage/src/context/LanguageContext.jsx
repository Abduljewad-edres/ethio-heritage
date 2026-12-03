import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    // Navigation
    home: 'Home',
    explore: 'Explore Heritage',
    historicalPlaces: 'Historical Places',
    cultures: 'Cultures & Traditions',
    foodCoffee: 'Food & Coffee',
    musicArts: 'Music & Arts',
    festivals: 'Festivals',
    stories: 'Stories & Oral History',
    artsCrafts: 'Arts & Crafts',
    languagesLit: 'Languages & Literature',
    interactiveMap: 'Interactive Map',
    virtualTours: '360° Virtual Tours',
    quizzes: 'Cultural Quizzes',
    about: 'About Us',
    contact: 'Contact',
    login: 'Log In',
    register: 'Register',
    logout: 'Log Out',
    dashboard: 'Dashboard',
    adminDashboard: 'Admin Control',
    historianDashboard: 'Historian Portal',
    institutionDashboard: 'Institution Portal',
    userDashboard: 'My Heritage',
    bookmarks: 'Bookmarks',
    notifications: 'Notifications',

    // Hero & Home
    heroTagline: 'Discover Ethiopia. Preserve Its Heritage. Share Its Stories.',
    heroSubtitle:
      'Immerse yourself in thousands of years of living history, majestic rock monuments, democratic traditions, sacred coffee ceremonies, and ancestral oral histories.',
    startExploring: 'Start Exploring',
    viewInteractiveMap: 'View Heritage Map',
    takeVirtualTour: 'Experience 360° Tours',
    featuredHeritage: 'Featured Heritage of Ethiopia',
    featuredSubtitle: 'Hand-picked national treasures preserved and verified by cultural historians.',
    exploreCategories: 'Explore by Cultural Domain',
    categoriesSubtitle: 'Delve into eight rich dimensions of Ethiopian culture and identity.',
    interactiveMapTeaserTitle: 'Journey Across Ethiopia’s Cultural Landscapes',
    interactiveMapTeaserDesc:
      'Pinpoint historical monuments, UNESCO World Heritage sites, and living traditions from the northern highlands to the southern rift valley.',
    openMap: 'Open Full Map',
    oralHistorySpotlight: 'Voices of Ancestors: Oral History Spotlight',
    readStory: 'Listen & Read Story',
    joinAsContributor: 'Are you a Historian or Cultural Institution?',
    contributorCta:
      'Collaborate with Heritage360 to document, verify, and digitally safeguard local traditions for future generations.',
    applyAsHistorian: 'Apply as Verified Historian',
    registerInstitution: 'Register Cultural Institution',

    // Common UI
    searchPlaceholder: 'Search places, traditions, foods, stories, or keywords...',
    filterByRegion: 'All Regions',
    filterByCategory: 'All Categories',
    filterByType: 'Record Type',
    all: 'All',
    viewDetails: 'View Heritage',
    saveToFavorites: 'Save to Favorites',
    saved: 'Saved',
    readMore: 'Read Full Story',
    backToExplore: 'Back to Discovery',
    loading: 'Loading cultural heritage records...',
    noResults: 'No heritage records found matching your criteria.',
    translationMissingNotice: 'Official translation pending for this language. Showing available content.',
    referencesAndSources: 'Historical References & Sources',
    visitingInformation: 'Visiting & Travel Information',
    conservationStatus: 'Conservation Status',
    bestTimeToVisit: 'Best Time to Visit',
    openingHours: 'Opening Hours',
    entranceFee: 'Entrance Fee',
    guideService: 'Certified Guide Service',
    travelTips: 'Helpful Tips',
    locationAndRegion: 'Location & Geography',
    associatedCommunities: 'Associated Communities',
    reportInaccuracy: 'Report Inaccurate Information',
    verifiedHeritage: 'Verified Heritage Record',

    // Quizzes
    quizTitle: 'Cultural Heritage Knowledge Quizzes',
    quizSubtitle: 'Test and deepen your knowledge of Ethiopian history, civilizations, music, and traditions.',
    difficulty: 'Difficulty',
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    questionsCount: 'Questions',
    startQuiz: 'Start Quiz',
    question: 'Question',
    submitAnswer: 'Confirm & Next',
    seeResults: 'Finish & View Score',
    yourScore: 'Your Score',
    explanation: 'Historical Insight',
    retakeQuiz: 'Retake Quiz',

    // Footer
    footerDesc:
      'Heritage360 is Ethiopia’s premier digital cultural preservation platform dedicated to safeguarding historical sites, languages, traditions, and oral histories in English, Afaan Oromoo, and Amharic.',
    unescoNote: 'Proudly documenting UNESCO World Heritage and Intangible Cultural Treasures across Ethiopia.',
    allRightsReserved: 'All rights reserved.',
  },

  om: {
    // Navigation
    home: 'Fuula Duraa',
    explore: 'Dhaala Aadaa Sakatta’i',
    historicalPlaces: 'Bakkeewwan Seenaa',
    cultures: 'Aadaa fi Duudhaa',
    foodCoffee: 'Nyaata fi Buna Aadaa',
    musicArts: 'Muuziqaa fi Aartii',
    festivals: 'Ayyaanota Aadaa',
    stories: 'Seenaa Afaanii fi Oduu',
    artsCrafts: 'Hojii Harkaa fi Aartii',
    languagesLit: 'Afaanota fi Barreeffama',
    interactiveMap: 'Kaartaa Seenaa',
    virtualTours: 'Daawwanna 360°',
    quizzes: 'Qormaata Aadaa',
    about: 'Waa’ee Keenya',
    contact: 'Nu Qunnamaa',
    login: 'Seeni',
    register: 'Galmaa’i',
    logout: 'Ba’i',
    dashboard: 'Gabatee Hojii',
    adminDashboard: 'To’annoo Admin',
    historianDashboard: 'Galmee Seenaa-Bari',
    institutionDashboard: 'Dhaabbata Aadaa',
    userDashboard: 'Dhaala Koo',
    bookmarks: 'Kanneen Kanneen Qabatan',
    notifications: 'Beeksisoota',

    // Hero & Home
    heroTagline: 'Itoophiyaa Daawwadhaa. Dhaala Ishee Eegaa. Seenaa Ishee Qoodaa.',
    heroSubtitle:
      'Seenaa waggoota kumaatamaa, manneen amantaa dhagaa, sirna diimookiraasii Gadaa, sirna buna dhuguu qulqulluu fi seenaa afaanii abbootii keenyaa keessa lixaatii hubadhaa.',
    startExploring: 'Sakatta’uu Eegali',
    viewInteractiveMap: 'Kaartaa Dhaalaa Ilaali',
    takeVirtualTour: 'Daawwanna 360° Hubadhu',
    featuredHeritage: 'Dhaala Aadaa Filatamo Itoophiyaa',
    featuredSubtitle: 'Qabeenya seenaa biyyaalessaa ogeeyyoota seenaatiin qoratamee mirkanaa’e.',
    exploreCategories: 'Gosa Aadaatiin Sakatta’i',
    categoriesSubtitle: 'Kallattiiwwan aadaa fi eenyummaa Itoophiyaa saddetan keessa lixaa.',
    interactiveMapTeaserTitle: 'Daandii Dhaala Aadaa Itoophiyaa',
    interactiveMapTeaserDesc:
      'Bakkeewwan seenaa, qabeenya UNESCO fi aadaa jiraataa kaabaa hanga kibbaatti kaartaa irratti ilaalaa.',
    openMap: 'Kaartaa Guutuu Bani',
    oralHistorySpotlight: 'Sagalee Abbootii: Xiyyeeffannoo Seenaa Afaanii',
    readStory: 'Dhaggeeffadhu & Dubbisi',
    joinAsContributor: 'Ogeessa Seenaa Yookiin Dhaabbata Aadaatii?',
    contributorCta:
      'Aadaa fi seenaa naannoo keessanii dhaloota boruutiif hambisuuf Heritage360 waliin hojjedhaa.',
    applyAsHistorian: 'Akka Seenaa-Baritti Iyyadhu',
    registerInstitution: 'Dhaabbata Aadaa Galmeessi',

    // Common UI
    searchPlaceholder: 'Bakkeewwan, aadaa, nyaata, oduu ykn jechoota barbaadi...',
    filterByRegion: 'Naannolee Hunda',
    filterByCategory: 'Ramaddii Hunda',
    filterByType: 'Gosa Galmee',
    all: 'Hunda',
    viewDetails: 'Dhaala Ilaali',
    saveToFavorites: 'Jaallatamootaatti Qabi',
    saved: 'Qabameera',
    readMore: 'Seenaa Guutuu Dubbisi',
    backToExplore: 'Gara Sakatta’aatti Deebi’i',
    loading: 'Galmeen dhaala aadaa fe’amaa jira...',
    noResults: 'Galmeen barbaaddan hin argamne.',
    translationMissingNotice: 'Hiikni sirnaa afaan kanaan hin xumuramne. Qabiyyee jiru agarsiisaa jira.',
    referencesAndSources: 'Wabiiwwan fi Maddoota Seenaa',
    visitingInformation: 'Odeeffannoo Daawwannaafi Imalaa',
    conservationStatus: 'Haala Eegumsa Qabeenyaa',
    bestTimeToVisit: 'Yeroo Gaarii Daawwannaa',
    openingHours: 'Sa’aatii Banaa',
    entranceFee: 'Kaffaltii Seensaa',
    guideService: 'Tajaajila Qajeelchaa',
    travelTips: 'Gorsa Daawwattootaaf',
    locationAndRegion: 'Bakka fi Ji’oograafii',
    associatedCommunities: 'Hawaasa Waliin Hidhata Qaban',
    reportInaccuracy: 'Odeeffannoo Dogoggoraa Gabaasi',
    verifiedHeritage: 'Galmee Dhaala Mirkanaa’e',

    // Quizzes
    quizTitle: 'Qormaata Beekumsa Dhaala Aadaa',
    quizSubtitle: 'Beekumsa keessan waa’ee seenaa, meeshaalee muuziqaa fi aadaa Itoophiyaa qoraa.',
    difficulty: 'Sadarkaa',
    beginner: 'Jalqabaa',
    intermediate: 'Giddu-galeessa',
    advanced: 'Olaanaa',
    questionsCount: 'Gaaffilee',
    startQuiz: 'Qormaata Eegali',
    question: 'Gaaffii',
    submitAnswer: 'Mirkaneessi & Itti Aani',
    seeResults: 'Xumuri & Qabxii Ilaali',
    yourScore: 'Qabxii Keessan',
    explanation: 'Ibsa Seenaa',
    retakeQuiz: 'Irra Deebi’ii Qori',

    // Footer
    footerDesc:
      'Heritage360 waltajjii dijiitaalaa guddaa Itoophiyaa kan seenaa, afaanota, aadaa fi seenaa afaanii Afaan Ingilizii, Afaan Oromoo fi Afaan Amaaraatiin tursiisuudha.',
    unescoNote: 'Qabeenya Dhaala Addunyaa UNESCO fi Dhaala Hin Qaqqabatamne Itoophiyaa galmeessa.',
    allRightsReserved: 'Mirgi hundi eegamaadha.',
  },

  am: {
    // Navigation
    home: 'መነሻ ገጽ',
    explore: 'ቅርሶችን ያስሱ',
    historicalPlaces: 'ታሪካዊ ቦታዎች',
    cultures: 'ባህልና ወጎች',
    foodCoffee: 'ምግብና ቡና ቅርስ',
    musicArts: 'ሙዚቃና ትርዒት',
    festivals: 'በዓላትና ኩነቶች',
    stories: 'የቃል ታሪክና ተረቶች',
    artsCrafts: 'ባህላዊ እደ-ጥበብ',
    languagesLit: 'ቋንቋዎችና ሥነ-ጽሑፍ',
    interactiveMap: 'ተግባራዊ የቅርስ ካርታ',
    virtualTours: '360° ምናባዊ ጉብኝት',
    quizzes: 'የባህል ጥያቄዎች',
    about: 'ስለ እኛ',
    contact: 'ያግኙን',
    login: 'ግባ',
    register: 'ተመዝገብ',
    logout: 'ውጣ',
    dashboard: 'የቁጥጥር ሰሌዳ',
    adminDashboard: 'የአስተዳዳሪ ማዕከል',
    historianDashboard: 'የታሪክ ተመራማሪ ፖርታል',
    institutionDashboard: 'የተቋማት ፖርታል',
    userDashboard: 'የእኔ ቅርሶች',
    bookmarks: 'የተቀመጡ ቅርሶች',
    notifications: 'ማሳወቂያዎች',

    // Hero & Home
    heroTagline: 'ኢትዮጵያን ያግኙ። ቅርሷን ይጠብቁ። ታሪኳን ያካፍሉ።',
    heroSubtitle:
      'በሺዎች የሚቆጠሩ ዓመታት ህያው ታሪክን፣ አስደናቂ የአለት ፍልፍል ቅርሶችን፣ ቀደምት የዲሞክራሲ ስርዓቶችን፣ የተከበረውን የቡና ባህልና የአባቶችን የቃል ታሪክ በጥልቀት ይመርምሩ።',
    startExploring: 'ማሰስ ጀምር',
    viewInteractiveMap: 'የቅርስ ካርታን ይመልከቱ',
    takeVirtualTour: '360° ምናባዊ ተሞክሮ',
    featuredHeritage: 'የተመረጡ የኢትዮጵያ ቅርሶች',
    featuredSubtitle: 'በባህልና ታሪክ ተመራማሪዎች የተረጋገጡና የተጠበቁ ብሔራዊ ቅርሶች።',
    exploreCategories: 'በቅርስ ዘርፎች ያስሱ',
    categoriesSubtitle: 'የኢትዮጵያን ባህላዊ ማንነት በሚያንጸባርቁ ስምንት ዘርፎች ውስጥ ይዘልቁ።',
    interactiveMapTeaserTitle: 'የኢትዮጵያ ታሪካዊ መልክዓ-ምድር ጉዞ',
    interactiveMapTeaserDesc:
      'ከሰሜኑ ከፍተኛ ተራሮች እስከ ደቡቡ ስምጥ ሸለቆ ድረስ ያሉ የዩኔስኮ የዓለም ቅርሶችንና ታሪካዊ ቦታዎችን በካርታ ላይ ያግኙ።',
    openMap: 'ሙሉ ካርታውን ክፈት',
    oralHistorySpotlight: 'የአባቶች ድምጽ፡ የቃል ታሪክ ትኩረት',
    readStory: 'ያዳምጡና ያንብቡ',
    joinAsContributor: 'የታሪክ ባለሙያ ወይስ የባህል ተቋም ነዎት?',
    contributorCta:
      'የአካባቢዎን ባህልና ታሪክ ለቀጣዩ ትውልድ በዲጂታል መንገድ ለማስተላለፍ ከHeritage360 ጋር በጋራ ይስሩ።',
    applyAsHistorian: 'የታሪክ ተመራማሪ ሆነው ያመልክቱ',
    registerInstitution: 'የባህል ተቋም ይመዝግቡ',

    // Common UI
    searchPlaceholder: 'ቦታዎችን፣ ባህሎችን፣ ምግቦችን፣ ተረቶችን ወይም ቃላትን ይፈልጉ...',
    filterByRegion: 'ሁሉም ክልሎች',
    filterByCategory: 'ሁሉም ዘርፎች',
    filterByType: 'የቅርስ ዓይነት',
    all: 'ሁሉም',
    viewDetails: 'ቅርሱን ይመልከቱ',
    saveToFavorites: 'ወደ ወደድኳቸው አስቀምጥ',
    saved: 'ተቀምጧል',
    readMore: 'ሙሉውን ታሪክ አንብብ',
    backToExplore: 'ወደ ማሰሻው ተመለስ',
    loading: 'የባህል ቅርሶች በመጫን ላይ ናቸው...',
    noResults: 'ከፍለጋዎ ጋር የሚዛመድ ቅርስ አልተገኘም።',
    translationMissingNotice: 'ለዚህ ቋንቋ ይፋዊ ትርጉም በመዘጋጀት ላይ ነው። ያለውን ይዘት እያሳየ ነው።',
    referencesAndSources: 'የታሪክ ዋቢዎችና ምንጮች',
    visitingInformation: 'የጉብኝትና የጉዞ መረጃዎች',
    conservationStatus: 'የቅርስ ጥበቃ ሁኔታ',
    bestTimeToVisit: 'ለመጎብኘት ተመራጭ ጊዜ',
    openingHours: 'የመክፈቻ ሰዓት',
    entranceFee: 'የመግቢያ ክፍያ',
    guideService: 'የአስጎብኚ አገልግሎት',
    travelTips: 'ጠቃሚ የጉዞ ምክሮች',
    locationAndRegion: 'አድራሻና መልክዓ-ምድር',
    associatedCommunities: 'ተዛማጅ ማህበረሰቦች',
    reportInaccuracy: 'የተሳሳተ መረጃ ሪፖርት አድርግ',
    verifiedHeritage: 'የተረጋገጠ የቅርስ መዝገብ',

    // Quizzes
    quizTitle: 'የባህል ቅርስ እውቀት ፈተናዎች',
    quizSubtitle: 'ስለ ኢትዮጵያ ታሪክ፣ ሙዚቃ መሳሪያዎች እና ባህላዊ ወጎች ያለዎትን እውቀት ይፈትሹ።',
    difficulty: 'ደረጃ',
    beginner: 'የመጀመሪያ ደረጃ',
    intermediate: 'መካከለኛ ደረጃ',
    advanced: 'ከፍተኛ ደረጃ',
    questionsCount: 'ጥያቄዎች',
    startQuiz: 'ፈተና ጀምር',
    question: 'ጥያቄ',
    submitAnswer: 'አረጋግጥና ቀጥል',
    seeResults: 'አጠናቅቅና ውጤት እይ',
    yourScore: 'የእርስዎ ውጤት',
    explanation: 'የታሪክ ማብራሪያ',
    retakeQuiz: 'እንደገና ፈትን',

    // Footer
    footerDesc:
      'Heritage360 የኢትዮጵያን ታሪካዊ ቅርሶች፣ ቋንቋዎች፣ ወጎች እና የቃል ታሪኮች በእንግሊዝኛ፣ በኦሮምኛ እና በአማርኛ ቋንቋዎች በዲጂታል መንገድ ጠብቆ ለማቆየት የተዘጋጀ መድረክ ነው።',
    unescoNote: 'በኢትዮጵያ ያሉ የዩኔስኮ የዓለም ቅርሶችን እና የማይዳሰሱ ቅርሶችን በክብር ይመዘግባል።',
    allRightsReserved: 'መብቱ በህግ የተጠበቀ ነው።',
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('heritage360_lang') || 'en';
  });

  const changeLanguage = (lang) => {
    if (['en', 'om', 'am'].includes(lang)) {
      setLanguage(lang);
      localStorage.setItem('heritage360_lang', lang);
      document.documentElement.lang = lang;
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Translate UI keys
  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  // Helper to extract text from multilingual DB object { en, om, am }
  const localize = (obj, fallback = '') => {
    if (!obj) return fallback;
    if (typeof obj === 'string') return obj;

    const val = obj[language];
    if (val && val.trim() !== '') return val;

    // Fallback to English if translation missing
    if (obj.en && obj.en.trim() !== '') {
      return obj.en;
    }
    // Fallback to any non-empty language
    return obj.am || obj.om || fallback;
  };

  const hasTranslation = (obj) => {
    if (!obj || typeof obj === 'string') return true;
    return Boolean(obj[language] && obj[language].trim() !== '');
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t, localize, hasTranslation }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

