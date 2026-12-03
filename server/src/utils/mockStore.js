// In-memory fallback dataset for when MongoDB is connecting or in standalone preview mode
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PERSIST_FILE = path.resolve(__dirname, '../../data/persisted_store.json');

export const mockContributions = [];

export const mockHistorianApplications = [
  {
    _id: 'happ_default_1',
    userId: {
      _id: 'usr_historian',
      fullName: 'Dr. Almaz Ayana',
      email: 'historian@heritage360.et',
      role: 'historian',
      accountStatus: 'active',
      profileImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
    },
    academicSpecialization: 'Ethiopian Cultural Archaeology & Medieval Studies',
    affiliationInstitution: 'Addis Ababa University',
    yearsOfExperience: 12,
    motivationStatement: 'Committed to peer reviewing and curating authentic historical records and documentation for Ethiopian heritage preservation.',
    professionalBiography: 'Professor of African History and Ethiopian Cultural Archaeology.',
    qualifications: 'PhD in Archaeology, Addis Ababa University',
    areasOfExpertise: ['Archaeology', 'Medieval Manuscripts', 'Rock-hewn Architecture'],
    applicationStatus: 'approved',
    submittedAt: new Date('2025-01-10T10:00:00Z'),
    createdAt: new Date('2025-01-10T10:00:00Z'),
  },
];

export const mockUsers = [
  {
    _id: 'usr_admin',
    fullName: 'Abebe Bikila (Admin)',
    email: 'admin@heritage360.et',
    password: 'Admin@123',
    role: 'admin',
    accountStatus: 'active',
    preferredLanguage: 'en',
    profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    bio: 'Platform administrator and cultural heritage archivist.',
  },
  {
    _id: 'usr_historian',
    fullName: 'Dr. Almaz Ayana',
    email: 'historian@heritage360.et',
    password: 'Historian@123',
    role: 'historian',
    accountStatus: 'active',
    preferredLanguage: 'om',
    profileImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
    bio: 'Professor of African History and Ethiopian Cultural Archaeology.',
  },
  {
    _id: 'usr_institution',
    fullName: 'Tewodros Kassahun',
    email: 'institution@heritage360.et',
    password: 'Institution@123',
    role: 'institution',
    accountStatus: 'active',
    preferredLanguage: 'am',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    bio: 'Director of Outreach at the National Heritage Institute.',
  },
  {
    _id: 'usr_user',
    fullName: 'Chaltu Gemechu',
    email: 'user@heritage360.et',
    password: 'User@123',
    role: 'user',
    accountStatus: 'active',
    preferredLanguage: 'en',
    profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    bio: 'Cultural enthusiast, student of Ethiopian folklore and languages.',
  },
];

export const mockRegions = [
  {
    _id: 'reg_aa',
    name: { en: 'Addis Ababa', om: 'Finfinnee', am: 'አዲስ አበባ' },
    regionCode: 'AA',
    description: {
      en: 'Capital city of Ethiopia and diplomatic hub of Africa.',
      om: 'Magaalaa guddittii Itoophiyaa fi wiirtuu dippiloomaasii Afrikaa.',
      am: 'የኢትዮጵያ ዋና ከተማ እና የአፍሪካ የዲፕሎማሲ ማዕከል።',
    },
    geographicInformation: { latitude: 9.032, longitude: 38.742, capital: 'Addis Ababa' },
    isActive: true,
  },
  {
    _id: 'reg_or',
    name: { en: 'Oromia', om: 'Oromiyaa', am: 'ኦሮሚያ' },
    regionCode: 'OR',
    description: {
      en: 'The largest regional state in Ethiopia, birthplace of the Gadaa system and coffee Arabica.',
      om: 'Naannoo bal’aa Itoophiyaa, bakka dhaloota sirna Gadaa fi buna Arabikaa.',
      am: 'በኢትዮጵያ ትልቁ ክልል፣ የገዳ ሥርዓት እና የቡና አረቢካ መገኛ።',
    },
    geographicInformation: { latitude: 8.54, longitude: 39.27, capital: 'Adama' },
    isActive: true,
  },
  {
    _id: 'reg_am',
    name: { en: 'Amhara', om: 'Amaaraa', am: 'አማራ' },
    regionCode: 'AM',
    description: {
      en: 'Home to historic landmarks including Lalibela rock churches, Gondar castles, and Lake Tana.',
      om: 'Bakka teessoo seenaa fi aadaa akka Laalliballaa, Goondar fi Haroo Xaanaa.',
      am: 'እንደ ላሊበላ ውቅር አብያተ ክርስቲያናት፣ የጎንደር ቤተመንግሥቶች እና የጣና ሐይቅ ያሉ ቅርሶች መገኛ።',
    },
    geographicInformation: { latitude: 11.6, longitude: 37.4, capital: 'Bahir Dar' },
    isActive: true,
  },
  {
    _id: 'reg_tg',
    name: { en: 'Tigray', om: 'Tigraay', am: 'ትግራይ' },
    regionCode: 'TG',
    description: {
      en: 'Ancient heartland of the Aksumite Empire, known for ancient stelae and cliff-hewn churches of Gheralta.',
      om: 'Wiirtuu durii Mootummaa Aksum, siidaawwan durii fi manneen amantaa Garaaltaa.',
      am: 'የጥንቱ የአክሱም ሥልጣኔ ማዕከል፣ የታሪክ ሀውልቶች እና የገራልታ አብያተ ክርስቲያናት መገኛ።',
    },
    geographicInformation: { latitude: 14.12, longitude: 38.72, capital: 'Mekelle' },
    isActive: true,
  },
  {
    _id: 'reg_hr',
    name: { en: 'Harari', om: 'Hararii', am: 'ሐረሪ' },
    regionCode: 'HR',
    description: {
      en: 'The historic walled city of Harar Jugol, renowned for its Islamic heritage and traditional stone architecture.',
      om: 'Magaalaa dawoo qabdu Harar Jugol, aadaa fi seenaa Isilaamaa qabdu.',
      am: 'በታሪካዊው የሐረር ጁጎል ግንብ እና በእስልምና ቅርስ የምትታወቀው ጥንታዊት ከተማ።',
    },
    geographicInformation: { latitude: 9.31, longitude: 42.12, capital: 'Harar' },
    isActive: true,
  },
  {
    _id: 'reg_sd',
    name: { en: 'Sidama', om: 'Sidaamaa', am: 'ሲዳማ' },
    regionCode: 'SD',
    description: {
      en: 'Famous for premium coffee and the Fichee-Chambalaalla New Year celebration (UNESCO).',
      om: 'Buna qulqullina olaanaa fi ayyaana waggaa haarawaa Fichee-Cambaalaallaatiin beekama.',
      am: 'በጥራት ቡናው እና በዩኔስኮ በተመዘገበው የፊቼ ጫምባላላ የአዲስ ዓመት በዓል የታወቀ ክልል።',
    },
    geographicInformation: { latitude: 6.8, longitude: 38.4, capital: 'Hawassa' },
    isActive: true,
  },
  {
    _id: 'reg_se',
    name: { en: 'South Ethiopia / Konso', om: 'Kibba Itoophiyaa / Konsoo', am: 'ደቡብ ኢትዮጵያ / ኮንሶ' },
    regionCode: 'SE',
    description: {
      en: 'Celebrated for terraced hillsides, wooden anthropomorphic statues (Waga), and distinct cultural landscapes.',
      om: 'Bakka daandiiwwan lafaa qonnaa fi fakkiiwwan mukaatiin (Wagaa) beekamu.',
      am: 'በእርከን እርሻ እና በባህላዊ የዋጋ እንጨት ቅርጾች የታወቀ የባህል ምድር።',
    },
    geographicInformation: { latitude: 5.34, longitude: 37.43, capital: 'Karat Konso' },
    isActive: true,
  },
];

export const mockCategories = [
  {
    _id: 'cat_places',
    name: { en: 'Historical Places', om: 'Bakkeewwan Seenaa', am: 'ታሪካዊ ቦታዎች' },
    slug: 'historical-places',
    icon: 'landmark',
    description: {
      en: 'Castles, rock churches, stelae, ruins, and national monuments of Ethiopia.',
      om: 'Gimbiiwwan, manneen amantaa dhagaa keessaa, siidaawwan fi bakkeewwan seenaa.',
      am: 'ቤተመንግሥቶች፣ የውቅር አብያተ ክርስቲያናት፣ ሀውልቶች እና ጥንታዊ ቅርሶች።',
    },
    isActive: true,
  },
  {
    _id: 'cat_cultures',
    name: { en: 'Cultures & Traditions', om: 'Aadaa fi Duudhaa', am: 'ባህልና ወጎች' },
    slug: 'cultures-traditions',
    icon: 'users',
    description: {
      en: 'Traditional governance like Gadaa, social customs, attire, and community ceremonies.',
      om: 'Sirna bulchiinsaa akka Gadaa, uffata aadaa, fi sirnoota hawaasaa.',
      am: 'እንደ ገዳ ሥርዓት ያሉ ባህላዊ አስተዳደሮች፣ ባህላዊ አልባሳት እና የማህበረሰብ ስርዓቶች።',
    },
    isActive: true,
  },
  {
    _id: 'cat_food',
    name: { en: 'Food & Coffee Heritage', om: 'Nnyaataa fi Buna Aadaa', am: 'ምግብና ቡና ቅርስ' },
    slug: 'food-coffee',
    icon: 'coffee',
    description: {
      en: 'Traditional Ethiopian dishes, sourdough injera, spices, and the sacred Buna Tetu ceremony.',
      om: 'Nyaata aadaa Itoophiyaa, buddeena, qullubbii fi sirna buna dhuguu.',
      am: 'የኢትዮጵያ ባህላዊ ምግቦች፣ እንጀራ፣ ቅመማ ቅመሞች እና የተከበረው የቡና ማፍላት ስርዓት።',
    },
    isActive: true,
  },
  {
    _id: 'cat_music',
    name: { en: 'Music & Performing Arts', om: 'Muuziqaa fi Aartii', am: 'ሙዚቃና ትርዒት ጥበባት' },
    slug: 'music-arts',
    icon: 'music',
    description: {
      en: 'Traditional instruments like Krar, Masenqo, and regional dances such as Eskista and Dhichisa.',
      om: 'Meeshaalee muuziqaa aadaa akka Kinaaraa, Masanqoo fi sirba aadaa.',
      am: 'እንደ ክራርና ማሲንቆ ያሉ ባህላዊ የሙዚቃ መሳሪያዎች እና እንደ እስክስታ ያሉ ውዝዋዜዎች።',
    },
    isActive: true,
  },
  {
    _id: 'cat_festivals',
    name: { en: 'Festivals & Celebrations', om: 'Ayyaanota Aadaa', am: 'በዓላትና ዝግጅቶች' },
    slug: 'festivals',
    icon: 'calendar',
    description: {
      en: 'Meskel, Timket, Irreecha, Fichee-Chambalaalla, and regional seasonal celebrations.',
      om: 'Ayyaanota akka Irreechaa, Masqalaa, Cuuphaa fi Fichee-Cambaalaallaa.',
      am: 'እንደ መስቀል፣ ጥምቀት፣ ኢሬቻ እና ፊቼ ጫምባላላ ያሉ ማራኪ የህዝብ በዓላት።',
    },
    isActive: true,
  },
  {
    _id: 'cat_arts',
    name: { en: 'Traditional Arts & Crafts', om: 'Hojii Harkaa fi Aartii', am: 'ባህላዊ ጥበባትና እደ-ጥበብ' },
    slug: 'arts-crafts',
    icon: 'brush',
    description: {
      en: 'Handloom weaving, pottery, silver filigree crosses, leatherwork, and basketry.',
      om: 'Hojii fooyyee uffataa, dhoqee, fannoo fi qodaa aadaa.',
      am: 'የሸማ ስራ፣ የሸክላ ስራ፣ የብር መስቀሎች ጥበብ እና የሰበዝ እደ-ጥበባት።',
    },
    isActive: true,
  },
  {
    _id: 'cat_languages',
    name: { en: 'Languages & Literature', om: 'Afaanota fi Barreeffama', am: 'ቋንቋዎችና ሥነ-ጽሑፍ' },
    slug: 'languages-literature',
    icon: 'book-open',
    description: {
      en: 'The ancient Ge’ez script, indigenous alphabets, traditional proverbs, and poetry.',
      om: 'Qubee Ge’ez, afaanota biyyaalessaa, mammaaksota fi og-barruu.',
      am: 'የግዕዝ ፊደላት፣ የብሔረሰቦች ቋንቋዎች፣ ተረቶችና ምሳሌያዊ አነጋገሮች።',
    },
    isActive: true,
  },
  {
    _id: 'cat_stories',
    name: { en: 'Stories & Oral History', om: 'Seenaa Afaanii fi Oduu', am: 'የቃል ታሪክና ተረቶች' },
    slug: 'oral-history',
    icon: 'mic',
    description: {
      en: 'Living memories, folktales, elder narratives, and oral transmissions across generations.',
      om: 'Seenaawwan maanguddootaa, sheekkoo durii fi daddabarsa aadaa afaanii.',
      am: 'ከአባቶች ሲወርድ ሲዋረድ የመጣ የቃል ታሪክ፣ አፈ-ታሪኮች እና ትውስታዎች።',
    },
    isActive: true,
  },
];

export const mockHeritageRecords = [
  {
    _id: 'rec_lalibela',
    title: {
      en: 'Rock-Hewn Churches of Lalibela',
      om: 'Manneen Amantaa Dhagaa Keessaa Laalliballaa',
      am: 'የላሊበላ ውቅር አብያተ ክርስቲያናት',
    },
    slug: 'rock-hewn-churches-of-lalibela',
    recordType: 'historical_site',
    categoryId: mockCategories[0],
    regionId: mockRegions[2],
    summary: {
      en: 'Eleven medieval monolithic cave churches carved out of solid volcanic rock in the 12th and 13th centuries under King Lalibela.',
      om: 'Manneen amantaa kudha tokkoo kanneen dhagaa lafaa gubbaa qofaa irraa jaarraa 12ffaa fi 13ffaa keessa Mootii Laalliballaatiin qotaman.',
      am: 'በ12ኛው እና 13ኛው መቶ ክፍለ ዘመን በንጉሥ ላሊበላ ዘመነ መንግሥት ከአንድ ወጥ አለት ተፈልፍለው የተሰሩ 11 ድንቅ አብያተ ክርስቲያናት።',
    },
    descriptions: {
      en: 'Often referred to as the Eighth Wonder of the World, the Rock-Hewn Churches of Lalibela represent a masterwork of engineering, devotion, and Ethiopian rock architecture. King Gebre Mesqel Lalibela sought to build a "New Jerusalem" after Muslim conquests halted Christian pilgrimages to the Holy Land. The most iconic structure, Bete Giyorgis (Church of St. George), is carved in the shape of a colossal Greek cross directly downward into the bedrock.',
      om: 'Dursanii dinqisiifamoo addunyaa saddeettaffaa jedhamanii kan waamaman, manneen amantaa Laalliballaa dandeettii ijaarsaa fi aartii dhagaa boonsaa Itoophiyaa agarsiisu. Bete Giyorgis bifa fannootiin lafa gadii qotamee kan ijaarame addunyaa irratti beekamaa dha.',
      am: 'የዓለማችን ስምንተኛው ድንቅ ተብለው የሚጠሩት የላሊበላ አብያተ ክርስቲያናት ጥንታዊ የኢትዮጵያ የስነ-ህንጻ እና የቴክኖሎጂ ጥበብ ማሳያ ናቸው። በተለይ ቤተ ጊዮርጊስ በመስቀል ቅርጽ ወደ መሬት ዘልቆ የተሰራው ህንጻ በዓለም ዙሪያ አድናቆትን ያተረፈ ነው።',
    },
    historicalBackground: {
      en: 'Built during the Zagwe Dynasty rule. Legend holds that angels assisted the builders by night, doubling the progress achieved by human stonemasons during the day.',
      om: 'Bara mootummaa Zaagwee keessa ijaarame. Seenaan akka himutti maleeykonni halkan dhufanii hojii guyyaa qaxxaamursiisu ture.',
      am: 'በዛግዌ ስርወ መንግስት የተገነባ ሲሆን፣ አፈ-ታሪክ እንደሚለው የቀን ሰራተኞችን ድካም መላእክት በሌሊት እየተረከቡ ያግዙ ነበር።',
    },
    location: {
      region: 'Amhara',
      zone: 'North Wollo',
      woreda: 'Lasta Woreda',
      city: 'Lalibela',
      specificLocality: 'Roha Volcanic Ridge',
      latitude: 12.0319,
      longitude: 39.0412,
      elevation: '2,500m above sea level',
    },
    architecturalDetails: {
      en: 'Carved straight down into monolithic volcanic basalt blocks without external bricks or mortar. Features subterranean passageways, catacombs, and drainage channels.',
      om: 'Dhagaa basalt qofa irraa kan tolfame, karaa lolaa bishaanii seera qabeessa qaba.',
      am: 'ከአንድ ወጥ የአለት ድንጋይ ያለ ጭቃና ሲሚንቶ ተፈልፍሎ የተሰራ፣ የመሬት ውስጥ መተላለፊያ መንገዶችንና የዝናብ መከላከያ ቦዮችን ያካተተ ድንቅ ጥበብ።',
    },
    culturalSignificance: {
      en: 'Acclaimed as the "New Jerusalem" of Africa and a paramount holy pilgrimage destination for Ethiopian Orthodox Tewahedo believers.',
      om: 'Iyyarusaalem haarawaa Afrikaa jedhamee waamama.',
      am: 'የአፍሪካ አህጉር አዲሷ እየሩሳሌም እና የኦርቶዶክስ ተዋህዶ ምዕመናን ታላቅ የጉዞ መዳረሻ።',
    },
    associatedCommunities: ['Amhara', 'Orthodox Tewahedo Community', 'Pilgrims'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1200&auto=format&fit=crop&q=80',
    galleryPhotos: [
      {
        url: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1200&auto=format&fit=crop&q=80',
        caption: 'Aerial view of Bete Giyorgis (Church of St. George) carved downward in the shape of a colossal Greek cross.',
        photographer: 'Ethiopian Heritage Conservation Trust',
      },
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80',
        caption: 'Deep subterranean trenches and interconnecting tunnels linking the sacred monolithic shrines.',
        photographer: 'UNESCO Field Archive',
      },
      {
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&auto=format&fit=crop&q=80',
        caption: 'Pilgrims and deacons holding ancient brass and silver processional crosses during Genna festival.',
        photographer: 'National Tourism Board',
      },
      {
        url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=1200&auto=format&fit=crop&q=80',
        caption: 'Monolithic facade showing ornate Aksumite relief window frames and carved stone cornices.',
        photographer: 'Dr. Mengistu Archive',
      },
    ],
    panoramaUrl: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=2000&auto=format&fit=crop&q=80',
    references: [
      { title: 'UNESCO World Heritage List No. 18', author: 'UNESCO', year: '1978', url: 'https://whc.unesco.org/en/list/18' },
    ],
    visitingInfo: {
      bestTime: 'October to March during Genna (Ethiopian Christmas) celebrations.',
      openHours: 'Daily 08:00 - 17:30',
      entranceFee: '$50 USD for international visitors.',
      guideAvailable: true,
      tips: 'Slip-off shoes and shawls recommended when entering sanctified inner chapels.',
    },
    conservationStatus: {
      status: 'Restored & Monitored',
      threatLevel: 'Moderate',
      conservationNotes: 'Protective shelters erected with EU/UNESCO assistance.',
    },
    featured: true,
    verificationStatus: 'verified',
    publicationStatus: 'published',
    visibility: 'public',
    publishedAt: new Date(),
  },
  {
    _id: 'rec_gadaa',
    title: {
      en: 'The Gadaa System of the Oromo',
      om: 'Sirna Gadaa Oromoo',
      am: 'የኦሮሞ የገዳ ሥርዓት',
    },
    slug: 'the-gadaa-system-of-the-oromo',
    recordType: 'culture_tradition',
    categoryId: mockCategories[1],
    regionId: mockRegions[1],
    summary: {
      en: 'An indigenous, egalitarian democratic socio-political governance system that guides the social, political, economic, and moral life of the Oromo people in 8-year generational cycles.',
      om: 'Sirna bulchiinsaa fi diimookiraasii dhalootaa kan Oromoon waggaa saddeet saddeetiin aangoo ittiin wal-harkaa fuudhu fi jireenya hawaasummaa ittiin hogganu.',
      am: 'የኦሮሞ ህዝብ ማህበራዊ፣ ፖለቲካዊ እና ኢኮኖሚያዊ ህይወቱን በየስምንት አመቱ በሰላማዊ የስልጣን ሽግግር የሚመራበት ቀደምት ዲሞክራሲያዊ ስርዓት።',
    },
    descriptions: {
      en: 'Inscribed by UNESCO as Intangible Cultural Heritage of Humanity in 2016, the Gadaa system organizes society into successive grades. Leadership is held for exactly eight years by the Abbaa Gadaa and his council before power is peacefully transitioned at the ceremonial Oda tree grounds.',
      om: 'Sirni Gadaa bara 2016 galmee UNESCO irratti akka Dhaala Aadaa Addunyaatti galmaa’e. Sirnichi sadarkaalee dhalootaa shaniin ijaarama.',
      am: 'በ2016 በዩኔስኮ በማይዳሰሱ የዓለም ቅርሶች ዝርዝር ውስጥ የተመዘገበው የገዳ ሥርዓት፣ ህብረተሰቡን በእድሜ እርከን ከፋፍሎ ፍትህና እኩልነትን ያረጋግጣል።',
    },
    historicalBackground: {
      en: 'Practiced for centuries across Oromia, historical assemblies took place at historical Oda sites including Oda Nabee, Oda Bultum, and Oda Rooba.',
      om: 'Jaarraa dheeraaf Oromiyaa keessatti kan hojiirra oolee fi waltajjiiwwan Odaa akka Odaa Nabee, Odaa Bultum, fi Odaa Roobaatti geggeeffama.',
      am: 'ለብዙ መቶ ዓመታት በኦሮሚያ ህዝብ ዘንድ የቆየ ሲሆን ጉባኤዎቹም በታሪካዊ የኦዳ ዛፎች ስር ይካሄዳሉ።',
    },
    location: {
      region: 'Oromia',
      zone: 'East Shewa / Borana / Guji',
      woreda: 'Ada’a & Yabello',
      city: 'Bishoftu / Borana',
      specificLocality: 'Oda Nabee & Oda Rooba Assemblies',
      latitude: 8.75,
      longitude: 38.98,
      elevation: '1,920m above sea level',
    },
    culturalSignificance: {
      en: 'Inscribed by UNESCO as Intangible Cultural Heritage of Humanity in 2016 for exemplifying indigenous African egalitarian democracy, human rights, and environmental harmony.',
      om: 'Dhaala Aadaa Hin Qaqqabatamne UNESCO ta’ee galmaa’e.',
      am: 'በ2016 በዩኔስኮ የተመዘገበ ቀደምት አፍሪካዊ የዲሞክራሲ ስርዓት።',
    },
    associatedCommunities: ['Oromo People', 'Gadaa Councils', 'Abbaa Gadaa Union'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80',
    galleryPhotos: [
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80',
        caption: 'Assembly of Abbaa Gadaa leaders and council delegates gathered beneath the sacred Oda tree.',
        photographer: 'Institute of Oromo Studies',
      },
      {
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&auto=format&fit=crop&q=80',
        caption: 'Traditional ceremonial Bokkuu scepter of authority and Kallacha forehead ornament.',
        photographer: 'Oromia Cultural Center',
      },
      {
        url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
        caption: 'Peaceful transition of governance power (Baallii dabarsuu) conducted every eight years.',
        photographer: 'Gadaa Council Archives',
      },
      {
        url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&auto=format&fit=crop&q=80',
        caption: 'Oromo women bearing the sacred Siinqee stick, symbolizing maternal honor and peaceful dispute mediation.',
        photographer: 'Community Archive',
      },
    ],
    references: [
      { title: 'Oromo Democracy: An Indigenous African Political System', author: 'Asmarom Legesse', year: '2000' },
    ],
    featured: true,
    verificationStatus: 'verified',
    publicationStatus: 'published',
    visibility: 'public',
    publishedAt: new Date(),
  },
  {
    _id: 'rec_coffee',
    title: {
      en: 'Traditional Ethiopian Coffee Ceremony (Buna Qala / Buna Tetu)',
      om: 'Sirna Buna Dhuguu Aadaa',
      am: 'የባህላዊ ቡና ማፍላት ሥርዓት (ቡና ጠጡ)',
    },
    slug: 'traditional-ethiopian-coffee-ceremony',
    recordType: 'food_coffee',
    categoryId: mockCategories[2],
    regionId: mockRegions[1],
    summary: {
      en: 'A cornerstone of Ethiopian hospitality and social bonding where raw green coffee beans are washed, roasted over charcoal, ground by mortar, and brewed three times in a clay pot (Jebena).',
      om: 'Sirna kabajaa fi jaalalaa kan buna margaa miiccanii, cilee irratti waadanii, mooyyeedhaan tumanii, jabana keessatti marsaa sadiin danfisan.',
      am: 'ጥሬ ቡና ታጥቦ፣ በከሰል ተቆልቶ፣ በሙቀጫ ተወቅጦ፣ በሸክላ ጀበና ሶስት ዙር (አቦል፣ ቶና፣ በረካ) የሚፈላ የኢትዮጵያውያን የእንግዳ ተቀባይነትና የወዳጅነት ማዕድ።',
    },
    descriptions: {
      en: 'The traditional coffee ceremony is conducted on a carpet of fresh fragrant grass (Ketema) accompanied by frankincense smoke. The brew is poured in three stages: Abol (first round), Tona (second round), and Bereka (final blessing round). Served with popcorn and roasted barley.',
      om: 'Sirni bunaa saaxinii marga qulqulluu fi ixaana aarsuun eegalama. Marsaaleen sadii: Abol, Toonaa, fi Barakaa dha.',
      am: 'ስርዓቱ በቄጤማ ሣር እና በእጣን ጢስ ታጅቦ ይቀርባል። ሶስቱ ዙሮች አቦል፣ ቶና እና በረካ በመባል ይታወቃሉ።',
    },
    historicalBackground: {
      en: 'According to centuries-old tradition, coffee was first discovered in Kaffa by an Ethiopian goat herder named Kaldi who noticed his herd energized after eating wild red berries.',
      om: 'Akka aadaa duriitti bunni duraan dursi Kaafaa keessatti tiksee re’ee Kuldii jedhamuun argame.',
      am: 'እንደ አፈ-ታሪኩ ቡና ለመጀመሪያ ጊዜ በካፋ ምድር በካልዲ በተባለ የፍየል እረኛ ተገኘ።',
    },
    architecturalDetails: {
      en: 'The Jebena clay pot is hand-molded without a wheel using organic indigenous riverbed clays. The brewing station is framed by woven straw fans (Gefagif), hand-carved wooden mortars (Mukecha), and polished brass frankincense burners (Girgira).',
      om: 'Jabanichi dhoqee lolaa qulqulluu irraa harka qofaan tolfama.',
      am: 'የሸክላ ጀበናው ከንጹሕ የሸክላ አፈር በእጅ የሚበጅ ሲሆን፣ የቡና ማፍያ ስፍራው በእጣን ማጨሻ (ግርጊራ)፣ በሙቀጫ እና በቄጤማ ሣር ያሸበርቃል።',
    },
    culturalSignificance: {
      en: 'The pinnacle of Ethiopian social communion, reconciliation, and hospitality. Sharing the three rounds (Abol, Tona, Bereka) seals friendships, resolves family disputes, and invites divine blessings onto the home.',
      om: 'Mallattoo nagaa, araaraa fi jaalala hawaasaati.',
      am: 'የኢትዮጵያውያን የወዳጅነት፣ የእርቅና የእንግዳ አቀባበል ጥልቅ ባህላዊ ማህበራዊ መሰረት።',
    },
    location: {
      region: 'Oromia',
      zone: 'Kaffa / Jimma',
      woreda: 'Bonga & Mana Woreda',
      city: 'Bonga & Jimma',
      specificLocality: 'Ancient Kaffa Rain Forest & Jimma Aba Jifar Highlands',
      latitude: 7.27,
      longitude: 36.23,
      elevation: '1,780m above sea level',
    },
    associatedCommunities: ['All Ethiopian Communities', 'Coffee Farmers', 'Elder Assemblies'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1200&auto=format&fit=crop&q=80',
    galleryPhotos: [
      {
        url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1200&auto=format&fit=crop&q=80',
        caption: 'Traditional black clay Jebena steaming alongside handleless porcelain cups (Cini) over fresh Ketema grass.',
        photographer: 'Ethiopian Cultural Documentation Center',
      },
      {
        url: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=1200&auto=format&fit=crop&q=80',
        caption: 'Elder woman gently roasting green coffee beans in a flat iron pan over glowing acacia wood coals.',
        photographer: 'Kaffa Biosphere Reserve Archive',
      },
      {
        url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&auto=format&fit=crop&q=80',
        caption: 'Pounding roasted beans with heavy pestle in a hand-hewn wooden mortar (Mukecha).',
        photographer: 'National Coffee Board',
      },
      {
        url: 'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=1200&auto=format&fit=crop&q=80',
        caption: 'Fragrant frankincense smoke rising from the Girgira clay burner beside golden roasted corn and popcorn.',
        photographer: 'Ato Yohannes Kebede Collection',
      },
    ],
    references: [
      { title: 'The Story of Coffee in Ethiopia', author: 'Ethiopian Coffee and Tea Authority', year: '2018' },
    ],
    featured: true,
    verificationStatus: 'verified',
    publicationStatus: 'published',
    visibility: 'public',
    publishedAt: new Date(),
  },
  {
    _id: 'rec_gondar',
    title: {
      en: 'Fasil Ghebbi & Gondar Castles',
      om: 'Gimbii Faasil fi Goondar',
      am: 'የፋሲል ግቢ እና የጎንደር ቤተመንግሥታት',
    },
    slug: 'fasil-ghebbi-gondar-castles',
    recordType: 'historical_site',
    categoryId: mockCategories[0],
    regionId: mockRegions[2],
    summary: {
      en: 'A 17th-century fortress city in northern Ethiopia that served as the residence of Ethiopian emperors from Emperor Fasilides to Emperor Bakaffa.',
      om: 'Magaalaa gimbii jaarraa 17ffaa kan mootonni Itoophiyaa akka Faasiiladas teessoo godhatan.',
      am: 'በ17ኛው ክፍለ ዘመን በአፄ ፋሲለደስ የተቆረቆረ እና የበርካታ የኢትዮጵያ ነገሥታት መቀመጫ የነበረ ታሪካዊ ምሽግና ቤተመንግሥት።',
    },
    descriptions: {
      en: 'Surrounded by a 900-meter-long stone wall, Fasil Ghebbi contains palaces, churches, monasteries, libraries, and unique thermal bathhouses. Known as the Camelot of Africa, it blends Nubian, Arab, Hindu, and Baroque European influences.',
      om: 'Dallaa dhagaa meetira 900 dheeratuun kan marfame, Gimbii Faasil manneen mootummaa, manneen amantaa fi mana kitaabaa qaba.',
      am: 'በ900 ሜትር ርዝመት ባለው የድንጋይ ግንብ የታጠረው የፋሲል ግቢ ቤተመንግሥቶችንና የፋሲል መዋኛ ገንዳን ይዟል።',
    },
    historicalBackground: {
      en: 'Founded in 1636 when Emperor Fasilides broke with the medieval tradition of roving imperial tent encampments and established a permanent capital at Gondar.',
      om: 'Bara 1636tti Mootii Faasiiladas duraan teessoo socho’aa ture dhiisee Goondar magaalaa guddoo dhaabbataa godhe.',
      am: 'በ1636 ዓ.ም በአፄ ፋሲለደስ ቋሚ ዋና ከተማ እንዲሆን ተመሰረተ።',
    },
    architecturalDetails: {
      en: 'Constructed from brown basalt stones bonded with lime mortar. Combines Aksumite architectural foundations with Portuguese Baroque towers, Moorish arches, and Hindu timber brackets across two- and three-story stone palaces.',
      om: 'Dhagaa basalt fi laayimii irraa kan tolfame, gimbiiwwan ol dheeroo fi balbala geengoo qaba.',
      am: 'ከቡናማ ባዛልት ድንጋይ በኖራ የተገነባ፣ የአክሱም፣ የፖርቱጋል ባሮክ እና የሙሪሽ ቅስቶች ቅይጥ የስነ-ህንጻ ጥበብ ውጤት።',
    },
    culturalSignificance: {
      en: 'Represented a golden renaissance of Ethiopian art, music, literature, and sovereign statecraft during the 17th and 18th centuries.',
      om: 'Wiirtuu aadaa, aartii fi mootummaa Itoophiyaa jaarraa 17ffaa ture.',
      am: 'በ17ኛው እና በ18ኛው ክፍለ ዘመን የኢትዮጵያ የስነ-ጥበብ፣ የሙዚቃ፣ የሥነ-ጽሑፍ እና የመንግሥት አስተዳደር ህዳሴ ማዕከል ነበር።',
    },
    location: {
      region: 'Amhara',
      zone: 'Central Gondar',
      woreda: 'Gondar Zuria',
      city: 'Gondar',
      specificLocality: 'Fasil Ghebbi Imperial Enclosure & Fasilides Bath',
      latitude: 12.6075,
      longitude: 37.4697,
      elevation: '2,133m above sea level',
    },
    associatedCommunities: ['Gondar Community', 'Historians', 'Traditional Stonemasons'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=1200&auto=format&fit=crop&q=80',
    galleryPhotos: [
      {
        url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=1200&auto=format&fit=crop&q=80',
        caption: 'The main three-story fortress palace of Emperor Fasilides crowned with four circular domed battlements.',
        photographer: 'Authority for Research & Conservation of Cultural Heritage (ARCCH)',
      },
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80',
        caption: 'Enqulal Gemb (Egg Castle) of Emperor Iyasu I with distinctive egg-shaped cupola.',
        photographer: 'UNESCO World Heritage Field Mission',
      },
      {
        url: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1200&auto=format&fit=crop&q=80',
        caption: 'The sunken Bath of Fasilides filled with water during Timket festival with ancient roots wrapping the stone walls.',
        photographer: 'Gondar Heritage Preservation Office',
      },
      {
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&auto=format&fit=crop&q=80',
        caption: 'The stone library of Emperor Yohannes I and royal chancery courtyard.',
        photographer: 'Dr. Getachew Haile Archives',
      },
    ],
    panoramaUrl: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=2000&auto=format&fit=crop&q=80',
    references: [
      { title: 'UNESCO World Heritage List No. 19', author: 'UNESCO', year: '1979' },
    ],
    visitingInfo: {
      bestTime: 'October to February, especially during Timket at Fasilides Bath.',
      openHours: 'Daily 08:30 - 18:00',
      entranceFee: '$20 USD for international visitors.',
      guideAvailable: true,
      tips: 'Visit early morning to capture sunrise over the castle towers.',
    },
    conservationStatus: {
      status: 'Stable',
      threatLevel: 'Low',
      conservationNotes: 'Maintained by Ethiopian Heritage Authority.',
    },
    featured: true,
    verificationStatus: 'verified',
    publicationStatus: 'published',
    visibility: 'public',
    publishedAt: new Date(),
  },
  {
    _id: 'rec_harar',
    title: {
      en: 'Harar Jugol – The Historic Fortified Town',
      om: 'Harar Jugol – Magaalaa Dawoo Seenaa',
      am: 'ሐረር ጁጎል – ታሪካዊው የተመሸገ ግንብ',
    },
    slug: 'harar-jugol-historic-fortified-town',
    recordType: 'historical_site',
    categoryId: mockCategories[0],
    regionId: mockRegions[4],
    summary: {
      en: 'A fortified historic Islamic city with 82 mosques, 102 shrines, and a unique maze of narrow cobblestone alleys preserved since the 13th to 16th centuries.',
      om: 'Magaalaa dawoo Isilaamaa kan masjiidota 82 fi awwaalcha qulqullootaa 102 qabdu.',
      am: '82 መስጊዶች፣ 102 ቅዱሳን መካነ-መቃብሮች እና ልዩ የጠባብ ጎዳናዎች አቀማመጥ ያላት ታሪካዊ የእስልምና ቅርስ ከተማ።',
    },
    descriptions: {
      en: 'Regarded as the fourth holiest city of Islam, Harar Jugol was constructed between the 13th and 16th centuries. Famous for its five historic gates, exquisite Harari traditional townhouses (Gē Gār), and the nocturnal tradition of feeding wild spotted hyenas.',
      om: 'Magaalaa qulqulluu Isilaamaa arfaffaa jedhamtee kan yaadamtu, Harar Jugol balbaloota shan seena-qabeessa qabdi.',
      am: 'በእስልምና አራተኛዋ ቅድስት ከተማ ተብላ የምትታወቀው ሐረር ጁጎል፣ አምስት ጥንታዊ በሮች እና ባህላዊ የጌ ጋር ቤቶች አሏት።',
    },
    historicalBackground: {
      en: 'Served as the capital of the Adal Sultanate under Ahmad ibn Ibrahim al-Ghazi (Emir Ahmad Gran).',
      om: 'Bara Amiir Ahimad Giraany wiirtuu Sulxaanummaa Adaal turte.',
      am: 'በአህመድ ግራኝ ዘመን የአዳል ሱልጣኔት ዋና ከተማ ነበረች።',
    },
    architecturalDetails: {
      en: 'Fortified perimeter wall (Jugol) 4 meters tall with 5 historic gates. Interior showcases traditional Gē Gār townhouses with multi-tier seating platforms (Nədäba) and wall niches (Tāqēt) displaying handmade basketry and porcelain.',
      om: 'Dallaa dheerina meetira 4 qabu fi balbaloota shan seena-qabeessa qabdi. Manneen keessaa teessoo nədäba fi taaqeetiin faayamu.',
      am: '4 ሜትር ቁመት ባለው ታሪካዊ ግንብ እና 5 ጥንታዊ በሮች የተከበበ፤ የውስጥ ክፍሎቹ በነደባ መደቦች እና በታቄት ቅርጻ-ቅርጾች የተዋቡ ናቸው።',
    },
    culturalSignificance: {
      en: 'Inscribed by UNESCO as a World Heritage Site. Celebrated worldwide for centuries of harmonious coexistence between Muslim and Christian communities and extraordinary handicraft heritage.',
      om: 'Wiirtuu aadaa addunyaa UNESCO fi fakkeenya obbolummaa amantaalee adda addaati.',
      am: 'በዩኔስኮ የዓለም ቅርስነት የተመዘገበች፣ የክርስትና እና እስልምና ተከታዮች ለዘመናት በሰላምና በፍቅር የኖሩባት ታሪካዊት ከተማ።',
    },
    location: {
      region: 'Harari',
      zone: 'Harari Walled City',
      woreda: 'Jugol Woreda',
      city: 'Harar',
      specificLocality: 'Harar Jugol Old Town & Fallana Gate',
      latitude: 9.3139,
      longitude: 42.1384,
      elevation: '1,885m above sea level',
    },
    associatedCommunities: ['Harari People', 'Oromo', 'Somali'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80',
    galleryPhotos: [
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80',
        caption: 'One of the five historic fortified stone gates (Bari) leading into Harar Jugol.',
        photographer: 'Harar Cultural Heritage Authority',
      },
      {
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&auto=format&fit=crop&q=80',
        caption: 'Winding cobblestone alleyways bordered by pastel whitewashed stone houses and wooden shutters.',
        photographer: 'UNESCO World Heritage Center',
      },
      {
        url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
        caption: 'Interior of a traditional Harari Gē Gār townhouse adorned with vibrant coiled Mesob baskets.',
        photographer: 'Sherif Harar City Museum',
      },
      {
        url: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1200&auto=format&fit=crop&q=80',
        caption: 'The celebrated nightly hyena-feeding ritual performed outside the ancient city walls at dusk.',
        photographer: 'East African Tourism Bureau',
      },
    ],
    panoramaUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=2000&auto=format&fit=crop&q=80',
    references: [
      { title: 'UNESCO World Heritage List No. 1189', author: 'UNESCO', year: '2006' },
    ],
    visitingInfo: {
      bestTime: 'November to March. Evening hyena feeding takes place outside the walls at dusk.',
      openHours: 'Open continuously within town walls.',
      entranceFee: '$10 USD museum passes.',
      guideAvailable: true,
      tips: 'Wear comfortable walking shoes for cobblestone alleys.',
    },
    conservationStatus: {
      status: 'Good',
      threatLevel: 'Moderate',
      conservationNotes: 'Community-led preservation projects protecting original plaster.',
    },
    featured: true,
    verificationStatus: 'verified',
    publicationStatus: 'published',
    visibility: 'public',
    publishedAt: new Date(),
  },
  {
    _id: 'rec_irreecha',
    title: {
      en: 'Irreecha Festival – Oromo Thanksgiving',
      om: 'Ayyaana Irreechaa',
      am: 'የኢሬቻ በዓል – የኦሮሞ የምስጋና በዓል',
    },
    slug: 'irreecha-festival-oromo-thanksgiving',
    recordType: 'festival',
    categoryId: mockCategories[4],
    regionId: mockRegions[1],
    summary: {
      en: 'The grand Thanksgiving celebration of the Oromo people held at the end of the rainy season to thank Waaqa (God) for peace, fertility, and new harvests.',
      om: 'Ayyaana guddaa galata Waaqayyoo kan xumura gannaa irratti nagaa, gabbinaa fi dhalaaf Hora Harsadii fi Hora Finfinneetti kabajamu.',
      am: 'የክረምቱ ወቅት አልፎ የመስከረም ብርሃን ሲመጣ የኦሮሞ ህዝብ ፈጣሪን ለሰላም፣ ለእርቅ እና ለበረከት የሚያመሰግንበት ታላቅ ህዝባዊ በዓል።',
    },
    descriptions: {
      en: 'Celebrated every autumn at sacred water bodies, millions gather dressed in elegant traditional white attire with colorful Oromo trimmings (Aadaa). Holding fresh green grass (Coqorsa) and wet flowers, elders (Abbaa Malkaa) lead blessings at the water’s edge.',
      om: 'Miliyoonaan lakkaa’aman uffata aadaa uffatanii, marga jiidhaa (Coqorsaa) fi abaaboo harkatti qabatanii Hora Harsadii fi Hora Finfinneetti walitti qabamu.',
      am: 'በሚሊዮኖች የሚቆጠሩ ሰዎች ባህላዊ ነጭ ልብሳቸውን ለብሰው፣ እርጥብ ቄጤማ በእጃቸው ይዘው በሆራ አርሰዲ እና በሆራ ፊንፊኔ ተሰባስበው ፈጣሪን ያመሰግናሉ።',
    },
    historicalBackground: {
      en: 'Practiced since ancient antiquity as an integral tenet of the Gadaa system, embodying reverence for nature and peaceful social harmony.',
      om: 'Bara durii irraa kaasee sirna Gadaa waliin hidhata cimaa qabaachuun seenaa dheeraa qaba.',
      am: 'ከልዩ ጥንታዊ ዘመናት ጀምሮ ከገዳ ስርዓት ጋር ተሳስሮ ሲከበር የኖረ ታሪካዊ በዓል ነው።',
    },
    architecturalDetails: {
      en: 'Sacred open-air water sanctuary grounds centered around Lake Hora Harsadi and natural mineral springs of Finfinnee. The sacred Malkaa (ford/riverbank) is ritually prepared with fresh Coqorsa grass and yellow Adey Abeba blossoms.',
      om: 'Waltajjii uumamaa qulqulluu haroo Hora Harsadii fi malkaa bishaanii irratti geggeeffama.',
      am: 'በተፈጥሯዊ የሆራ ሐይቅ እና ምንጭ ዳርቻዎች የሚከበር ሲሆን፣ በቄጤማ ሣርና በአደይ አበባ ያጌጣል።',
    },
    culturalSignificance: {
      en: 'A premier symbol of Oromo identity, peaceful assembly, reconciliation, ecological reverence, and spiritual gratitude to Waaqa for blessings of the monsoon rains.',
      om: 'Mallattoo tokkummaa, nagaa, fi aadaa Oromooti.',
      am: 'የኦሮሞ ህዝብ ማንነት፣ አንድነት፣ የሰላም እና የተፈጥሮ ፍቅር መገለጫ የሆነ ታላቅ በዓል።',
    },
    location: {
      region: 'Oromia',
      zone: 'East Shewa & Addis Ababa',
      woreda: 'Bishoftu Town & Kirkos Subcity',
      city: 'Bishoftu & Addis Ababa',
      specificLocality: 'Lake Hora Harsadi Shores & Hora Finfinnee Springs',
      latitude: 8.74,
      longitude: 38.98,
      elevation: '1,920m above sea level',
    },
    associatedCommunities: ['Oromo People', 'All Ethiopian Citizens', 'Abbaa Malkaa Council'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&auto=format&fit=crop&q=80',
    galleryPhotos: [
      {
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&auto=format&fit=crop&q=80',
        caption: 'Vibrant crowd of millions carrying fresh green Coqorsa grass along the serene shores of Lake Hora Harsadi.',
        photographer: 'Oromia Tourism Commission',
      },
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80',
        caption: 'Respected Abbaa Malkaa elders performing traditional prayers of thanksgiving and peace at the water’s edge.',
        photographer: 'Institute of Oromo Studies Archive',
      },
      {
        url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
        caption: 'Oromo women bearing ceremonial Siinqee sticks and ornate beadwork celebrating maternal blessings.',
        photographer: 'Bishoftu Cultural Bureau',
      },
      {
        url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=1200&auto=format&fit=crop&q=80',
        caption: 'Celebratory procession in downtown Finfinnee during Irreecha Birraa harvest thanksgiving.',
        photographer: 'National Cultural Media Archive',
      },
    ],
    references: [
      { title: 'The Sacred Waters of Irreecha', author: 'Institute of Oromo Studies', year: '2021' },
    ],
    visitingInfo: {
      bestTime: 'Late September / Early October.',
      openHours: 'Morning rituals commence at dawn 06:00.',
      entranceFee: 'Free public celebration.',
      guideAvailable: true,
      tips: 'Arrive early; bring traditional grass and respect cultural customs at the water.',
    },
    conservationStatus: {
      status: 'Active living heritage',
      threatLevel: 'Low',
      conservationNotes: 'Inscriptions underway for international recognition.',
    },
    featured: true,
    verificationStatus: 'verified',
    publicationStatus: 'published',
    visibility: 'public',
    publishedAt: new Date(),
  },
  {
    _id: 'rec_music',
    title: {
      en: 'Traditional Musical Instruments: Krar, Masenqo, and Kebero',
      om: 'Meeshaalee Muuziqaa Aadaa: Kiraara, Masanqoo fi Kabaaroa',
      am: 'ባህላዊ የሙዚቃ መሳሪያዎች፡ ክራር፣ ማሲንቆ እና ከበሮ',
    },
    slug: 'traditional-instruments-krar-masenqo-kebero',
    recordType: 'music_arts',
    categoryId: mockCategories[3],
    regionId: mockRegions[0],
    summary: {
      en: 'An ensemble of indigenous Ethiopian musical instruments including the 5 or 6-stringed lyre (Krar), the single-string bowed lute (Masenqo), and large liturgical double-headed drums (Kebero).',
      om: 'Meeshaalee muuziqaa aadaa Itoophiyaa kan akka Kiraaraa (kawaala), Masanqoo (harka tokkoo), fi Kabaaroo kabajaa.',
      am: 'ባለ አምስት ወይም ስድስት ክር ክራር፣ ባለ አንድ ክር ማሲንቆ እና በቤተክርስቲያንና በበዓላት የሚደለቀው ባለ ሁለት አፍ ከበሮ።',
    },
    descriptions: {
      en: 'The Masenqo is played by Azmari minstrels with horsehair bow, tuned to distinct Ethiopian pentatonic modes: Tezeta, Anchihoye, Bati, and Ambassel.',
      om: 'Masanqoon rifeensa fardaatiin hojjetamee Azmaariiwwaniin taphatama. Kiraarri ammoo sagalee mi’aawaa baasa.',
      am: 'ማሲንቆ በአዝማሪዎች አማካኝነት ድንቅ ግጥሞችና ዜማዎች የሚሰነዘርበት ሲሆን፣ ክራር ደግሞ በአራቱ የኢትዮጵያ ቅኝቶች ይቃኛል።',
    },
    historicalBackground: {
      en: 'Roots trace back to Saint Yared in the 6th century who codified sacred musical notation.',
      om: 'Jaarraa 6ffaa keessa qulqulluu Yaarediin kan eegalame seenaa qaba.',
      am: 'በ6ኛው መቶ ክፍለ ዘመን በቅዱስ ያሬድ የተመሰረተ ረጅም ታሪክ አለው።',
    },
    architecturalDetails: {
      en: 'Crafted from hollowed indigenous timber (wanza or juniper) resonator bowls wrapped with taut calfhide rawhide membranes. Bridges and soundposts are delicately placed to support horsehair strings and goat gut.',
      om: 'Muka wanzaa fi gogaa re’ee yookiin saawwaa irraa qulqullinaan hojjetama.',
      am: 'ከዋንዛ እንጨትና ከለስላሳ ቆዳ የሚበጁ፣ የፈረስ ጭራ ክሮችና የአኮስቲክ ድምጽ ማስተጋቢያ ሳጥኖችን ያካተቱ ናቸው።',
    },
    culturalSignificance: {
      en: 'Preserves the living oral poetry of Azmari troubadours, spiritual Tewahedo Zema chants, and celebratory festive dances across all Ethiopian regions.',
      om: 'Sagalee aadaa, faaruu amantaa, fi dhiichisa uummataa kan qabate dha.',
      am: 'የአዝማሪዎችን ግጥምና ዜማ፣ የቅዱስ ያሬድ የዜማ ምልክቶችን እና የህዝቡን ባህላዊ ጭፈራዎች ህያው አድርጎ የሚያቆይ ቅርስ።',
    },
    location: {
      region: 'Addis Ababa',
      zone: 'Arada & Yeka',
      woreda: 'Piazza Cultural Quarter',
      city: 'Addis Ababa',
      specificLocality: 'Yared School of Music & National Theatre',
      latitude: 9.03,
      longitude: 38.74,
      elevation: '2,355m above sea level',
    },
    associatedCommunities: ['Azmaris', 'Traditional Musicians', 'Liturgical Choirs'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
    galleryPhotos: [
      {
        url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
        caption: 'Handcrafted traditional 6-string Krar lyre with carved wooden resonator bowl and goat skin membrane.',
        photographer: 'Yared Music Conservatory Collection',
      },
      {
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&auto=format&fit=crop&q=80',
        caption: 'Azmari minstrel performing with single-string diamond-shaped Masenqo and curved bow.',
        photographer: 'National Cultural Center Archive',
      },
      {
        url: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1200&auto=format&fit=crop&q=80',
        caption: 'Large liturgical Kebero drum used in Ethiopian Orthodox church services and celebratory festivals.',
        photographer: 'Addis Ababa Heritage Collection',
      },
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80',
        caption: 'Master artisan carving the soundbox of a traditional Begena (Harp of David).',
        photographer: 'Entoto Artisan Guild',
      },
    ],
    audioUrl: 'https://actions.google.com/sounds/v1/musical_instruments/string_harp_strum.ogg',
    featured: false,
    verificationStatus: 'verified',
    publicationStatus: 'published',
    visibility: 'public',
    publishedAt: new Date(),
  },
  {
    _id: 'rec_script',
    title: {
      en: 'Ancient Ge’ez Script and the Fidel Syllabary',
      om: 'Qubee Ge’ez fi Sirna Barreeffamaa',
      am: 'የግዕዝ ፊደላት እና የፊደል ስነ-ስርዓት',
    },
    slug: 'ancient-geez-script-fidel-syllabary',
    recordType: 'language_literature',
    categoryId: mockCategories[6],
    regionId: mockRegions[3],
    summary: {
      en: 'One of the oldest continuously written scripts in Africa, an abugida where consonants are systematically combined with vowel markers to form over 200 characters.',
      om: 'Sirna barreeffamaa durii Afrikaa keessaa tokko kan qubeewwan sagalee waliin walitti hidhata qaban.',
      am: 'በአፍሪካ ምድር ካሉ ጥንታዊ የጽህፈት ስርዓቶች ግንባር ቀደሙ፤ ተነባቢዎችን ከአናባቢዎች ጋር በማዋሃድ ከ200 በላይ ፊደላትን የያዘው የአቡጊዳ ስነ-ስርዓት።',
    },
    descriptions: {
      en: 'Dating back to the Aksumite Empire and vocalized by King Ezana in the 4th century CE, the Ge’ez Fidel is the bedrock of Ethiopian manuscripts and literature.',
      om: 'Jaarraa 4ffaa Mootii Eezaanaa bara Aksum keessa kan afaan dubbii waliin walsime.',
      am: 'በአክሱም ስርወ-መንግስት ዘመን በአፄ ኢዛና አማካኝነት አናባቢዎች የተጨመሩለት የግዕዝ ፊደል ለዘመናዊው አማርኛ እና ትግርኛ የጽህፈት መሰረት ነው።',
    },
    historicalBackground: {
      en: 'Evolved from the South Semitic script, preserved in stone inscriptions and illuminated vellum gospels.',
      om: 'Dhagaa fi saantii warqee durii irratti kan barraa’e dha.',
      am: 'በድንጋይ ላይ የተቀረጹ ጽሁፎች እና በብራና መጽሐፍት ተጠብቆ የቆየ ነው።',
    },
    architecturalDetails: {
      en: 'Inscribed with reed pens (Qelem) using organic soot ink and cinnabar on calfskin parchment (Branna). Manuscripts feature intricate geometric borders (Harag) and miniature religious paintings.',
      om: 'Qalama mukaa fi gogaa jibichaa (Branna) qulqulluu irratti kan barreeffamu dha.',
      am: 'በቀለምና በብራና ላይ የሚጻፍ ሆኖ፣ በሐረግ ስነ-ስዕሎችና በደማቅ ቀለማት የተዋበ ጥንታዊ የጽህፈት ስራ ነው።',
    },
    culturalSignificance: {
      en: 'The sole indigenous African alphasyllabic writing system in unbroken continuous use for two millennia, housing philosophical, theological, and historical treasures of Ethiopian civilization.',
      om: 'Sirna qubee Afrikaa isa qofa kan waggoota kuma lamaaf walirraa hin cinne.',
      am: 'በአፍሪካ ምድር ለሁለት ሺህ ዓመታት ያህል ሳይቋረጥ ያገለገለ ብቸኛው ቀደምት ፊደልና የኢትዮጵያ ስልጣኔ ኩራት።',
    },
    location: {
      region: 'Tigray',
      zone: 'Central Tigray',
      woreda: 'Axum Town Woreda',
      city: 'Axum',
      specificLocality: 'St. Mary of Zion Monastery & Aksumite Inscriptions Park',
      latitude: 14.13,
      longitude: 38.71,
      elevation: '2,131m above sea level',
    },
    associatedCommunities: ['Scholars', 'Linguists', 'Monasteries', 'Historians'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&auto=format&fit=crop&q=80',
    galleryPhotos: [
      {
        url: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&auto=format&fit=crop&q=80',
        caption: 'Ancient 6th-century illuminated parchment page from the Garima Gospels written in vocalized Ge’ez.',
        photographer: 'Garima Monastery Library Trust',
      },
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80',
        caption: 'The trilingual stone inscription of King Ezana of Axum carved in Greek, Sabaean, and Ge’ez.',
        photographer: 'Axum Archaeological Mission',
      },
      {
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&auto=format&fit=crop&q=80',
        caption: 'Monastic scribe (Qes) demonstrating traditional quill penmanship on stretched vellum parchment.',
        photographer: 'National Archives & Library of Ethiopia',
      },
      {
        url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=1200&auto=format&fit=crop&q=80',
        caption: 'Ge’ez Fidel syllabary table displaying the seven vowel orders for over thirty consonantal characters.',
        photographer: 'Institute of Ethiopian Studies',
      },
    ],
    featured: false,
    verificationStatus: 'verified',
    publicationStatus: 'published',
    visibility: 'public',
    publishedAt: new Date(),
  },
];

export const mockStories = [
  {
    _id: 'story_kaldi',
    heritageRecordId: mockHeritageRecords[2],
    title: {
      en: 'The Tale of Kaldi and the Dancing Goats',
      om: 'Oduu Kuldii fi Re’oota Sirban',
      am: 'የካልዲ እና የፈነጠዙት ፍየሎች ታሪክ',
    },
    narratorName: 'Ato Berhanu Wolde & Elder Qajeelaa',
    narratorConsent: true,
    storyText: {
      en: 'Deep in the misty highlands of ancient Kaffa, a young goat herder named Kaldi noticed that after nibbling on the bright crimson berries of an unfamiliar shrub, his herd began leaping and prancing with extraordinary vigor. Kaldi brought some berries to a nearby monastery where the abbot declared them devilish and cast them into the fire. As the beans roasted, an intoxicating aroma filled the chamber. The monks pulled the roasted beans from the embers, ground them, and dissolved them in hot water—discovering that the brew kept them alert through late-night prayers.',
      om: 'Bara durii keessa Kaafaa keessatti tikseen re’ee Kuldii jedhamu akka re’oonni isaa ija mukaa diimaa erga nyaatanii booda sirbaa fi utaalaa turan arge. Kuldii ija mukaa kana gara mana amantaa geesse. Luboonni jalqaba ibidda keessatti yeroo darban urgaan gaariin ba’e. Sana booda buna bishaan keessatti danfisanii dhugan.',
      am: 'በካፋ ደኖች ውስጥ ካልዲ የተባለ የፍየል እረኛ ፍየሎቹ ቀያይ የዛፍ ፍሬዎችን ከተመገቡ በኋላ በከፍተኛ ፍስሃ ሲዘሉና ሲቦርቁ ተመለከተ። ፍሬዎቹንም ወደ አቅራቢያው ገዳም ወሰደ። አባቶች መጀመሪያ በእሳት ቢጥሉትም፣ የተጠበሰው ቡና ያወጣው ልዩ መዓዛ ልባቸውን ማረከው። አውጥተውም በውሃ አፍልተው በመጠጣት ሌሊቱን ሙሉ ለጸሎት የሚያነቃቃ ኃይል እንዳለው አወቁ።',
    },
    language: 'en',
    collectionLocation: 'Bonga, Kaffa Zone',
    collectionDate: new Date('2024-05-12'),
    sourceInformation: 'Transcribed from regional oral archive of Kaffa elders.',
    accessLevel: 'public',
  },
  {
    _id: 'story_lalibela',
    heritageRecordId: mockHeritageRecords[0],
    title: {
      en: 'The Vision of King Lalibela',
      om: 'Mul’ata Mootii Laalliballaa',
      am: 'የንጉሥ ላሊበላ ራዕይ',
    },
    narratorName: 'Kesis Welde Gabriel',
    narratorConsent: true,
    storyText: {
      en: 'When Saint Gebre Mesqel Lalibela was born, a dense swarm of bees surrounded his cradle without stinging him. His mother proclaimed, "The bees recognize that this child will rule." Years later, while in a divine visionary sleep, he was instructed to carve churches directly out of the mountains so that the faith would be rooted in immovable stone forever.',
      om: 'Mootiin Laalliballaa yeroo dhalate kanniisni baay’een osoo isa hin ciniinin naannoo isaa marse. Haati isaas "kanniisni kun mootii akka ta’u beeke" jette. Sana booda mul’ataan manneen amantaa dhagaa keessaa akka qotu ajajame.',
      am: 'ንጉሥ ላሊበላ በተወለደ ጊዜ ንቦች ሳይነድፉት በዙሪያው ከበውት ነበር። እናቱም "ንቦች የልጄን ንግሥና አወቁ" በማለት ላሊበላ ብላ ሰየመችው። ከጊዜ በኋላም በእግዚአብሔር ታዞ ከድንጋይ የተቀረጹትን ድንቅ አብያተ ክርስቲያናት አንጿል።',
    },
    language: 'en',
    collectionLocation: 'Lalibela Town',
    collectionDate: new Date('2023-11-20'),
    sourceInformation: 'Church manuscript oral transmission.',
    accessLevel: 'public',
  },
];

export const mockQuizzes = [
  {
    _id: 'quiz_beginner',
    title: {
      en: 'Ethiopian Cultural Heritage: Beginner Discovery',
      om: 'Qormaata Aadaa Itoophiyaa: Jalqabaa',
      am: 'የኢትዮጵያ ባህልና ቅርስ፡ የመጀመሪያ ደረጃ ፈተና',
    },
    description: {
      en: 'Test your foundational knowledge on Ethiopia’s celebrated landmarks, traditions, and origins.',
      om: 'Beekumsa keessan waa’ee seenaa fi aadaa beekamoo Itoophiyaa qoraa.',
      am: 'ስለ ኢትዮጵያ ታዋቂ ቅርሶችና ባህሎች ያለዎትን የመጀመሪያ ደረጃ እውቀት ይፈትሹ።',
    },
    difficulty: 'beginner',
    questions: [
      {
        _id: 'q1',
        questionText: {
          en: 'Which medieval king is credited with building the monolithic rock-hewn churches in northern Ethiopia?',
          om: 'Manneen amantaa dhagaa Laalliballaa kan ijaarse mootii kami?',
          am: 'የላሊበላ ውቅር አብያተ ክርስቲያናትን ያነጸው ታዋቂው ንጉሥ ማን ነው?',
        },
        options: [
          { en: 'King Lalibela', om: 'Mootii Laalliballaa', am: 'ንጉሥ ላሊበላ' },
          { en: 'Emperor Fasilides', om: 'Mootii Faasiiladas', am: 'አፄ ፋሲለደስ' },
          { en: 'King Ezana', om: 'Mootii Eezaanaa', am: 'ንጉሥ ኢዛና' },
          { en: 'Emperor Menelik II', om: 'Mootii Minilik II', am: 'ዳግማዊ አፄ ምኒልክ' },
        ],
        correctAnswerIndex: 0,
        explanation: {
          en: 'King Gebre Mesqel Lalibela oversaw the construction of all eleven rock churches in Roha during the Zagwe dynasty.',
          om: 'Mootiin Laalliballaa jaarraa 12ffaa keessa manneen amantaa 11 qotanii ijaaran.',
          am: 'ንጉሥ ገብረ መስቀል ላሊበላ በ12ኛው መቶ ክፍለ ዘመን 11ዱንም አብያተ ክርስቲያናት ከአንድ ወጥ አለት አሳንጿል።',
        },
      },
      {
        _id: 'q2',
        questionText: {
          en: 'What is the traditional name for the three rounds of the Ethiopian coffee ceremony?',
          om: 'Maqaan marsaalee sadan sirna buna aadaa maali?',
          am: 'በባህላዊ የቡና አፈላል ስርዓት ውስጥ የሶስቱ ዙሮች ስያሜ ምን ይባላል?',
        },
        options: [
          { en: 'Abol, Tona, Bereka', om: 'Abol, Toonaa, Barakaa', am: 'አቦል፣ ቶና፣ በረካ' },
          { en: 'Kaffa, Buna, Jebena', om: 'Kaafaa, Buna, Jabana', am: 'ካፋ፣ ቡና፣ ጀበና' },
          { en: 'Tezeta, Bati, Ambassel', om: 'Tizita, Baatii, Ambaasal', am: 'ትዝታ፣ ባቲ፣ አምባሰል' },
          { en: 'Oda, Gadaa, Chaffe', om: 'Odaa, Gadaa, Caffee', am: 'ኦዳ፣ ገዳ፣ ጨፌ' },
        ],
        correctAnswerIndex: 0,
        explanation: {
          en: 'Abol is the first and strongest brew, followed by Tona, and completed with Bereka (the blessing).',
          om: 'Marsaan duraa Abol, lammaffaan Toonaa, sadaffaan Barakaa jedhamu.',
          am: 'አቦል የመጀመሪያውና ጠንካራው፣ ቶና ሁለተኛው እንዲሁም በረካ የበረከቱና የማጠቃለያው ዙር ነው።',
        },
      },
      {
        _id: 'q3',
        questionText: {
          en: 'The Gadaa system transfers social and political leadership every how many years?',
          om: 'Sirni Gadaa waggaa meeqa meeqaan aangoo wal-harkaa fuudha?',
          am: 'የገዳ ሥርዓት በስንት ዓመት አንዴ ነው ሰላማዊ የስልጣን ሽግግር የሚያደርገው?',
        },
        options: [
          { en: '4 years', om: 'Waggaa 4', am: 'በ4 ዓመት' },
          { en: '8 years', om: 'Waggaa 8', am: 'በ8 ዓመት' },
          { en: '10 years', om: 'Waggaa 10', am: 'በ10 ዓመት' },
          { en: '12 years', om: 'Waggaa 12', am: 'በ12 ዓመት' },
        ],
        correctAnswerIndex: 1,
        explanation: {
          en: 'Under the Gadaa system, leadership is strictly exercised for eight years before power is passed to the next Gadaa generation.',
          om: 'Sirna Gadaa keessatti waggaa saddeet saddeetiin aangoon nagaan wal-harkaa fuudhama.',
          am: 'በገዳ ሥርዓት አንድ አባ ገዳ እና ጉባኤው ለስምንት ዓመታት ብቻ አገልግለው ስልጣኑን ለቀጣዩ ትውልድ ያስረክባሉ።',
        },
      },
    ],
  },
];

export const mockVirtualTours = [
  {
    _id: 'tour_lalibela',
    id: 'lalibela',
    title: {
      en: 'Rock-Hewn Church of St. George (Bete Giyorgis), Lalibela',
      om: 'Mana Amantaa Qulqulluu Giyoorgis Laalliballaa',
      am: 'የቅዱስ ጊዮርጊስ ውቅር ቤተክርስቲያን (ቤተ ጊዮርጊስ)፣ ላሊበላ',
    },
    slug: 'bete-giyorgis-lalibela-360',
    region: 'Amhara',
    imageUrl: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=2000&auto=format&fit=crop&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800&auto=format&fit=crop&q=80',
    description: {
      en: '12th-century monolithic rock-hewn cruciform church carved 12 meters straight down into volcanic tuff bedrock.',
      om: 'Bara mootummaa Zaagwee keessa dhagaa lafaa gubbaa qofaa irraa kan qotame.',
      am: 'በ12ኛው መቶ ክፍለ ዘመን ከአንድ ወጥ አለት ወደ መሬት ዘልቆ የተሰራው ድንቅ የመስቀል ቅርጽ ህንጻ።',
    },
    hotspots: [
      { x: 30, y: 55, title: 'Cruciform Roof', text: 'Three Greek crosses carved into the stone roof to channel rainwater.' },
      { x: 65, y: 70, title: 'Entrance Trench', text: 'Deep subterranean trench connecting the 11 rock churches of Lalibela.' },
    ],
    order: 1,
    isFeatured: true,
    isActive: true,
    createdAt: new Date(),
  },
  {
    _id: 'tour_gondar',
    id: 'gondar',
    title: {
      en: 'Fasil Ghebbi Imperial Castle & Towers, Gondar',
      om: 'Gimbii Faasil fi Gamoo Goondar',
      am: 'የፋሲል ግቢ ቤተመንግሥትና ግንቦች፣ ጎንደር',
    },
    slug: 'fasil-ghebbi-imperial-castle-gondar-360',
    region: 'Amhara',
    imageUrl: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=2000&auto=format&fit=crop&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=800&auto=format&fit=crop&q=80',
    description: {
      en: '17th-century castle of Emperor Fasilides, known as the Camelot of Africa, surrounded by 900 meters of protective stone wall.',
      om: 'Gimbii mootii Faasiiladas jaarraa 17ffaa keessa Goondaritti ijaarame.',
      am: 'በ17ኛው ክፍለ ዘመን በአፄ ፋሲለደስ የተገነባው ታሪካዊው ቤተመንግሥት።',
    },
    hotspots: [
      { x: 45, y: 40, title: 'Main Watchtower', text: 'Strategic 32-meter stone watchtower overlooking the ancient imperial capital.' },
    ],
    order: 2,
    isFeatured: true,
    isActive: true,
    createdAt: new Date(),
  },
  {
    _id: 'tour_harar',
    id: 'harar',
    title: {
      en: 'Harar Jugol Ancient Walled City & Historic Gates',
      om: 'Harar Jugol fi Balbaloota Seenaa',
      am: 'የሐረር ጁጎል ጥንታዊ ግንብና ታሪካዊ በሮች',
    },
    slug: 'harar-jugol-ancient-walled-city-360',
    region: 'Harari',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=2000&auto=format&fit=crop&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&auto=format&fit=crop&q=80',
    description: {
      en: 'Fourth holiest city of Islam with 82 historic mosques, 102 shrines, and five 16th-century fortified stone gates.',
      om: 'Magaalaa dawoo seena-qabeessa kan masjiidota 82 fi awwaalcha 102 qabdu.',
      am: '82 መስጊዶችና 5 ታሪካዊ በሮች ያሏት በዩኔስኮ የተመዘገበችው ጥንታዊ የእስልምና ቅርስ ከተማ።',
    },
    hotspots: [
      { x: 50, y: 60, title: 'Shoa Gate (Asmadin Bari)', text: 'Historical western portal of the historic fortified wall.' },
    ],
    order: 3,
    isFeatured: true,
    isActive: true,
    createdAt: new Date(),
  },
  {
    _id: 'tour_axum',
    id: 'axum',
    title: {
      en: 'Northern Stelae Park of Ancient Aksum',
      om: 'Siidaawwan Seenaa Aksum',
      am: 'የጥንታዊ አክሱም የሀውልቶች ፓርክ',
    },
    slug: 'northern-stelae-park-aksum-360',
    region: 'Tigray',
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=2000&auto=format&fit=crop&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop&q=80',
    description: {
      en: 'Colossal 24-meter single-granite obelisk erected in the 4th century by King Ezana, symbol of ancient Aksumite engineering.',
      om: 'Siidaa dhagaa granite meetira 24 dheeratu kan bara Mootii Eezaanaa ijaarame.',
      am: 'በ4ኛው መቶ ክፍለ ዘመን በአፄ ኢዛና የተተከለው ባለ 24 ሜትር ግዙፉ የአክሱም ሀውልት።',
    },
    hotspots: [
      { x: 52, y: 48, title: 'Great Stele Carvings', text: 'False doors and multi-story false windows carved in pure granite.' },
    ],
    order: 4,
    isFeatured: true,
    isActive: true,
    createdAt: new Date(),
  },
];

export const mockContactMessages = [
  {
    _id: 'msg_001',
    fullName: 'Dr. Helen Pankhurst',
    email: 'helen.p@heritage-research.org',
    subject: 'Donation of 19th-Century Ethiopian Manuscripts',
    message: 'Greetings Heritage360 team. Our university research collection has preserved several rare Geez liturgical manuscripts from the Gondarine era. We wish to collaborate on trilingual digital preservation and high-resolution scanning.',
    status: 'unread',
    adminNotes: '',
    createdAt: new Date(Date.now() - 3600000 * 4), // 4 hours ago
  },
  {
    _id: 'msg_002',
    fullName: 'Ato Daniel Lemma',
    email: 'daniel.lemma@adama.edu.et',
    subject: 'Feedback on Oromo Gadaa Oral History Transcripts',
    message: 'I reviewed the Gadaa system oral history audio archives. The elder narratives are exceptionally accurate. We have three additional verified Abbaa Gadaa audio recordings from Guji zone we would love to contribute.',
    status: 'read',
    adminNotes: 'Reviewed by lead curator. Reached out for audio delivery.',
    createdAt: new Date(Date.now() - 3600000 * 28), // yesterday
  },
  {
    _id: 'msg_003',
    fullName: 'Bethlehem Tadesse',
    email: 'bethlehem.t@gmail.com',
    subject: 'Request for Cultural Quizzes School Curriculum Integration',
    message: 'Hello! I am a history teacher in Addis Ababa. Can we use the Heritage360 cultural quizzes in our secondary school cultural heritage club competitions?',
    status: 'replied',
    adminNotes: 'Permitted and shared printable PDF answer guide.',
    repliedAt: new Date(Date.now() - 3600000 * 12),
    createdAt: new Date(Date.now() - 3600000 * 50),
  },
];

export const mockContactInfo = {
  email: 'info@heritage360.et',
  supportEmail: 'contact@heritage360.et',
  phone: '+251 11 123 4567',
  emergencyPhone: '+251 91 122 3344',
  address: {
    en: 'National Archives & Heritage Center, Churchill Avenue, Addis Ababa, Ethiopia',
    om: 'Wiirtuu Galmee fi Qabeenya Aadaa Biyyooleessaa, Daandii Charchil, Finfinnee',
    am: 'ብሔራዊ የቅርስና የሰነድ ጥበቃ ማዕከል፣ ቸርችል ጎዳና፣ አዲስ አበባ፣ ኢትዮጵያ',
  },
  officeHours: {
    en: 'Monday – Friday: 8:30 AM – 5:30 PM (EAT)',
    om: 'Wiixata – Jimaata: Waaree dura 8:30 – Waaree booda 5:30',
    am: 'ከሰኞ – ዓርብ፡ ከጠዋቱ 2:30 – ከሰዓት 11:30',
  },
};

export const mockAboutContent = {
  tagline: {
    en: 'Digitally preserving, documenting, and celebrating thousands of years of living Ethiopian heritage.',
    om: 'Waggoota kumaatamaaf aadaa fi seenaa jiraataa Itoophiyaa dijitaalaan eeguu fi beeksisuu.',
    am: 'የሺህ ዓመታት ድንቅ የኢትዮጵያ ታሪክና ህያው ባህልን በዲጂታል መንገድ መጠበቅና ማስተዋወቅ።',
  },
  vision: {
    en: 'Heritage360 is Ethiopia’s premier digital cultural ecosystem, connecting indigenous memories, living traditions, and world-heritage architectural wonders with global audiences, researchers, and future generations.',
    om: 'Heritage360 sirna dijitaalaa aadaa Itoophiyaa isa olaanaadha; seenaa durii fi aadaa jiraataa dhaloota dhufuliif kan dabarsudha.',
    am: 'ሄሪቴጅ360 የኢትዮጵያን ጥንታዊ ቅርሶች፣ ህያው ወጎችና የትውልድ ማስታወሻዎችን ለዓለም አቀፍ ተመልካችና ለመጪው ትውልድ የሚያስተዋውቅ ቀዳሚ መድረክ ነው።',
  },
  sections: [
    {
      id: 'purpose',
      title: {
        en: '1. Purpose & Core Mission',
        om: '1. Kaayyoo fi Ergama Guddaa',
        am: '1. ዓላማና ዋነኛ ተልዕኮ',
      },
      content: {
        en: 'Preserve, document, explore, and promote Ethiopia’s extraordinary cultural and historical heritage across all eleven regional states and chartered cities through verified crowdsourced and institutional collaboration.',
        om: 'Aadaa fi seenaa Itoophiyaa naannoolee hundaa keessatti walitti qabuu, galmeessuu fi dhaloota dhufuliif dabarsuu.',
        am: 'በሁሉም የሀገራችን ክልሎች የሚገኙ የጥበብ፣ የታሪክ፣ የቋንቋ እና የባህል ቅርሶችን ሳይበረዙ ለቀጣዩ ትውልድ በዲጂታል ቴክኖሎጂ ማቆየት።',
      },
    },
    {
      id: 'trilingual',
      title: {
        en: '2. Native Trilingual Foundation',
        om: '2. Hundee Afaanii Sadii',
        am: '2. የሶስት ቋንቋዎች ተደራሽነት',
      },
      content: {
        en: 'Language carries cultural memory. Heritage360 is built natively in English, Afaan Oromoo, and Amharic with independent translation workflows and indigenous Ge\'ez and Latin orthography preservation.',
        om: 'Afaan mallattoo aadaati. Heritage360 guutummaatti Afaan Oromoo, Afaan Ingilizii fi Afaan Amaaraatiin qophaa’e.',
        am: 'ቋንቋ የታሪክና የባህል ማኅደር በመሆኑ ሄሪቴጅ360 በእንግሊዝኛ፣ በአፋን ኦሮሞና በአማርኛ ቋንቋዎች የተሟላ አገልግሎት ይሰጣል።',
      },
    },
    {
      id: 'verification',
      title: {
        en: '3. Rigorous Content Verification (BR-02)',
        om: '3. Mirkaneessa Qulqullina Seenaa',
        am: '3. ጥብቅ የታሪክና የመረጃ ማረጋገጫ ስርዓት',
      },
      content: {
        en: 'To prevent historical distortions, every heritage record and oral story is vetted by certified historians and authorized cultural institutions before public archiving.',
        om: 'Dogoggora seenaa ittisuuf ogeeyyii seenaa fi dhaabbilee aadaatiin qoramee erga mirkanaa’ee booda maxxanfama.',
        am: 'የታሪክ መዛባትን ለመከላከል ሁሉም ይዘቶች በታሪክ ተመራማሪዎችና በባህል ተቋማት ተገምግመው ትክክለኛነታቸው ከተረጋገጠ በኋላ ብቻ ይታተማሉ።',
      },
    },
  ],
  pillars: [
    { label: 'Verified Sites', value: '1,200+', subtext: 'UNESCO & National Monoliths' },
    { label: 'Oral Archives', value: '3,500+', subtext: 'Living Elder Voices' },
    { label: 'Virtual Tours', value: '360° HD', subtext: 'Equirectangular Spheres' },
    { label: 'Active Historians', value: '180+', subtext: 'Certified Researchers' },
  ],
};

// Disk Persistence for fallback/offline store
export const saveMockStore = () => {
  try {
    const dir = path.dirname(PERSIST_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const data = {
      mockVirtualTours,
      mockHeritageRecords,
      mockStories,
      mockQuizzes,
      mockContactMessages,
      mockContactInfo,
      mockAboutContent,
      mockUsers,
      mockContributions,
      mockHistorianApplications,
    };
    fs.writeFileSync(PERSIST_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (e) {
    console.error('[MockStore] Failed to persist data to disk:', e.message);
  }
};

export const loadMockStore = () => {
  try {
    if (fs.existsSync(PERSIST_FILE)) {
      const raw = fs.readFileSync(PERSIST_FILE, 'utf-8');
      const data = JSON.parse(raw);
      if (Array.isArray(data.mockVirtualTours) && data.mockVirtualTours.length > 0) {
        mockVirtualTours.length = 0;
        mockVirtualTours.push(...data.mockVirtualTours);
      }
      if (Array.isArray(data.mockHeritageRecords) && data.mockHeritageRecords.length > 0) {
        mockHeritageRecords.length = 0;
        mockHeritageRecords.push(...data.mockHeritageRecords);
      }
      if (Array.isArray(data.mockStories) && data.mockStories.length > 0) {
        mockStories.length = 0;
        mockStories.push(...data.mockStories);
      }
      if (Array.isArray(data.mockQuizzes) && data.mockQuizzes.length > 0) {
        mockQuizzes.length = 0;
        mockQuizzes.push(...data.mockQuizzes);
      }
      if (Array.isArray(data.mockContactMessages) && data.mockContactMessages.length > 0) {
        mockContactMessages.length = 0;
        mockContactMessages.push(...data.mockContactMessages);
      }
      if (data.mockContactInfo) {
        Object.assign(mockContactInfo, data.mockContactInfo);
      }
      if (data.mockAboutContent) {
        Object.assign(mockAboutContent, data.mockAboutContent);
      }
      if (Array.isArray(data.mockUsers) && data.mockUsers.length > 0) {
        mockUsers.length = 0;
        mockUsers.push(...data.mockUsers);
      }
      if (Array.isArray(data.mockContributions)) {
        mockContributions.length = 0;
        mockContributions.push(...data.mockContributions);
      }
      if (Array.isArray(data.mockHistorianApplications) && data.mockHistorianApplications.length > 0) {
        mockHistorianApplications.length = 0;
        mockHistorianApplications.push(...data.mockHistorianApplications);
      }
    }
  } catch (e) {
    console.error('[MockStore] Failed to load persisted store:', e.message);
  }
};

// Auto-load persisted store on startup
loadMockStore();


