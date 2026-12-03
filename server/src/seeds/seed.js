import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import {
  User,
  Institution,
  Region,
  Category,
  HeritageRecord,
  Story,
  Quiz,
  AuditLog,
  VirtualTour,
  ContactMessage,
  SiteSetting,
} from '../models/index.js';
import {
  mockHeritageRecords,
  mockVirtualTours,
  mockContactMessages,
  mockContactInfo,
  mockAboutContent,
} from '../utils/mockStore.js';

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Explicitly resolve .env
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/heritage360';

export const seedDatabase = async (disconnectWhenDone = false) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      console.log('[Seed] Connecting to MongoDB at:', MONGODB_URI);
      await mongoose.connect(MONGODB_URI);
    }
    console.log('[Seed] Connected. Clearing previous seed collections...');

    await Promise.all([
      User.deleteMany({}),
      Institution.deleteMany({}),
      Region.deleteMany({}),
      Category.deleteMany({}),
      HeritageRecord.deleteMany({}),
      Story.deleteMany({}),
      Quiz.deleteMany({}),
      AuditLog.deleteMany({}),
      VirtualTour.deleteMany({}),
      ContactMessage.deleteMany({}),
      SiteSetting.deleteMany({}),
    ]);

    console.log('[Seed] Creating demo users...');
    const salt = await bcrypt.genSalt(10);
    const [adminPassword, historianPassword, instPassword, userPassword] = await Promise.all([
      bcrypt.hash('Admin@123', salt),
      bcrypt.hash('Historian@123', salt),
      bcrypt.hash('Institution@123', salt),
      bcrypt.hash('User@123', salt),
    ]);

    const admin = await User.create({
      fullName: 'Abebe Bikila (Admin)',
      email: 'admin@heritage360.et',
      passwordHash: adminPassword,
      role: 'admin',
      accountStatus: 'active',
      preferredLanguage: 'en',
      bio: 'Platform administrator and cultural heritage archivist.',
      profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    });

    const historian = await User.create({
      fullName: 'Dr. Almaz Ayana',
      email: 'historian@heritage360.et',
      passwordHash: historianPassword,
      role: 'historian',
      accountStatus: 'active',
      preferredLanguage: 'om',
      bio: 'Professor of African History and Ethiopian Cultural Archaeology.',
      profileImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
    });

    const institutionRep = await User.create({
      fullName: 'Tewodros Kassahun',
      email: 'institution@heritage360.et',
      passwordHash: instPassword,
      role: 'institution',
      accountStatus: 'active',
      preferredLanguage: 'am',
      bio: 'Director of Outreach at the National Heritage Institute.',
      profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    });

    const standardUser = await User.create({
      fullName: 'Chaltu Gemechu',
      email: 'user@heritage360.et',
      passwordHash: userPassword,
      role: 'user',
      accountStatus: 'active',
      preferredLanguage: 'en',
      bio: 'Cultural enthusiast, student of Ethiopian folklore and languages.',
      profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    });

    console.log('[Seed] Creating cultural institutions...');
    const nationalMuseum = await Institution.create({
      institutionName: 'National Museum of Ethiopia',
      institutionType: 'museum',
      description: 'Primary national museum of Ethiopia located in Addis Ababa, home of the famous hominid Lucy (Dinknesh).',
      contactEmail: 'info@nationalmuseum.gov.et',
      contactPhone: '+251 11 123 4567',
      address: 'King George VI Street, Addis Ababa',
      region: 'Addis Ababa',
      website: 'https://nationalmuseum.gov.et',
      representativeUserId: institutionRep._id,
      verificationStatus: 'verified',
      verifiedBy: admin._id,
      verifiedAt: new Date(),
    });

    console.log('[Seed] Creating Ethiopian regions...');
    const regions = await Region.insertMany([
      {
        name: { en: 'Addis Ababa', om: 'Finfinnee', am: 'አዲስ አበባ' },
        regionCode: 'AA',
        description: {
          en: 'Capital city of Ethiopia and diplomatic hub of Africa.',
          om: 'Magaalaa guddittii Itoophiyaa fi wiirtuu dippiloomaasii Afrikaa.',
          am: 'የኢትዮጵያ ዋና ከተማ እና የአፍሪካ የዲፕሎማሲ ማዕከል።',
        },
        geographicInformation: { latitude: 9.032, longitude: 38.742, capital: 'Addis Ababa' },
      },
      {
        name: { en: 'Oromia', om: 'Oromiyaa', am: 'ኦሮሚያ' },
        regionCode: 'OR',
        description: {
          en: 'The largest regional state in Ethiopia, birthplace of the Gadaa system and coffee Arabica.',
          om: 'Naannoo bal’aa Itoophiyaa, bakka dhaloota sirna Gadaa fi buna Arabikaa.',
          am: 'በኢትዮጵያ ትልቁ ክልል፣ የገዳ ሥርዓት እና የቡና አረቢካ መገኛ።',
        },
        geographicInformation: { latitude: 8.54, longitude: 39.27, capital: 'Adama' },
      },
      {
        name: { en: 'Amhara', om: 'Amaaraa', am: 'አማራ' },
        regionCode: 'AM',
        description: {
          en: 'Home to majestic historic landmarks including Lalibela rock churches, Gondar castles, and Lake Tana.',
          om: 'Bakka teessoo seenaa fi aadaa akka Laalliballaa, Goondar fi Haroo Xaanaa.',
          am: 'እንደ ላሊበላ ውቅር አብያተ ክርስቲያናት፣ የጎንደር ቤተመንግሥቶች እና የጣና ሐይቅ ያሉ ቅርሶች መገኛ።',
        },
        geographicInformation: { latitude: 11.6, longitude: 37.4, capital: 'Bahir Dar' },
      },
      {
        name: { en: 'Tigray', om: 'Tigraay', am: 'ትግራይ' },
        regionCode: 'TG',
        description: {
          en: 'Ancient heartland of the Aksumite Empire, known for ancient stelae and cliff-hewn churches of Gheralta.',
          om: 'Wiirtuu durii Mootummaa Aksum, siidaawwan durii fi manneen amantaa Garaaltaa.',
          am: 'የጥንቱ የአክሱም ሥልጣኔ ማዕከል፣ የታሪክ ሀውልቶች እና የገራልታ አብያተ ክርስቲያናት መገኛ።',
        },
        geographicInformation: { latitude: 14.12, longitude: 38.72, capital: 'Mekelle' },
      },
      {
        name: { en: 'Harari', om: 'Hararii', am: 'ሐረሪ' },
        regionCode: 'HR',
        description: {
          en: 'The historic walled city of Harar Jugol, renowned for its Islamic heritage and traditional stone architecture.',
          om: 'Magaalaa dawoo qabdu Harar Jugol, aadaa fi seenaa Isilaamaa qabdu.',
          am: 'በታሪካዊው የሐረር ጁጎል ግንብ እና በእስልምና ቅርስ የምትታወቀው ጥንታዊት ከተማ።',
        },
        geographicInformation: { latitude: 9.31, longitude: 42.12, capital: 'Harar' },
      },
      {
        name: { en: 'Sidama', om: 'Sidaamaa', am: 'ሲዳማ' },
        regionCode: 'SD',
        description: {
          en: 'Famous for premium coffee and the Fichee-Chambalaalla New Year celebration (UNESCO).',
          om: 'Buna qulqullina olaanaa fi ayyaana waggaa haarawaa Fichee-Cambaalaallaatiin beekama.',
          am: 'በጥራት ቡናው እና በዩኔስኮ በተመዘገበው የፊቼ ጫምባላላ የአዲስ ዓመት በዓል የታወቀ ክልል።',
        },
        geographicInformation: { latitude: 6.8, longitude: 38.4, capital: 'Hawassa' },
      },
      {
        name: { en: 'South Ethiopia / Konso', om: 'Kibba Itoophiyaa / Konsoo', am: 'ደቡብ ኢትዮጵያ / ኮንሶ' },
        regionCode: 'SE',
        description: {
          en: 'Celebrated for terraced hillsides, wooden anthropomorphic statues (Waga), and distinct cultural landscapes.',
          om: 'Bakka daandiiwwan lafaa qonnaa fi fakkiiwwan mukaatiin (Wagaa) beekamu.',
          am: 'በእርከን እርሻ እና በባህላዊ የዋጋ እንጨት ቅርጾች የታወቀ የባህል ምድር።',
        },
        geographicInformation: { latitude: 5.34, longitude: 37.43, capital: 'Karat Konso' },
      },
    ]);

    console.log('[Seed] Creating categories...');
    const categories = await Category.insertMany([
      {
        name: { en: 'Historical Places', om: 'Bakkeewwan Seenaa', am: 'ታሪካዊ ቦታዎች' },
        slug: 'historical-places',
        icon: 'landmark',
        description: {
          en: 'Castles, rock churches, stelae, ruins, and national monuments of Ethiopia.',
          om: 'Gimbiiwwan, manneen amantaa dhagaa keessaa, siidaawwan fi bakkeewwan seenaa.',
          am: 'ቤተመንግሥቶች፣ የውቅር አብያተ ክርስቲያናት፣ ሀውልቶች እና ጥንታዊ ቅርሶች።',
        },
      },
      {
        name: { en: 'Cultures & Traditions', om: 'Aadaa fi Duudhaa', am: 'ባህልና ወጎች' },
        slug: 'cultures-traditions',
        icon: 'users',
        description: {
          en: 'Traditional governance like Gadaa, social customs, attire, and community ceremonies.',
          om: 'Sirna bulchiinsaa akka Gadaa, uffata aadaa, fi sirnoota hawaasaa.',
          am: 'እንደ ገዳ ሥርዓት ያሉ ባህላዊ አስተዳደሮች፣ ባህላዊ አልባሳት እና የማህበረሰብ ስርዓቶች።',
        },
      },
      {
        name: { en: 'Food & Coffee Heritage', om: 'Nnyaataa fi Buna Aadaa', am: 'ምግብና ቡና ቅርስ' },
        slug: 'food-coffee',
        icon: 'coffee',
        description: {
          en: 'Traditional Ethiopian dishes, sourdough injera, spices, and the sacred Buna Tetu ceremony.',
          om: 'Nyaata aadaa Itoophiyaa, buddeena, qullubbii fi sirna buna dhuguu.',
          am: 'የኢትዮጵያ ባህላዊ ምግቦች፣ እንጀራ፣ ቅመማ ቅመሞች እና የተከበረው የቡና ማፍላት ስርዓት።',
        },
      },
      {
        name: { en: 'Music & Performing Arts', om: 'Muuziqaa fi Aartii', am: 'ሙዚቃና ትርዒት ጥበባት' },
        slug: 'music-arts',
        icon: 'music',
        description: {
          en: 'Traditional instruments like Krar, Masenqo, and regional dances such as Eskista and Dhichisa.',
          om: 'Meeshaalee muuziqaa aadaa akka Kinaaraa, Masanqoo fi sirba aadaa.',
          am: 'እንደ ክራርና ማሲንቆ ያሉ ባህላዊ የሙዚቃ መሳሪያዎች እና እንደ እስክስታ ያሉ ውዝዋዜዎች።',
        },
      },
      {
        name: { en: 'Festivals & Celebrations', om: 'Ayyaanota Aadaa', am: 'በዓላትና ዝግጅቶች' },
        slug: 'festivals',
        icon: 'calendar',
        description: {
          en: 'Meskel, Timket, Irreecha, Fichee-Chambalaalla, and regional seasonal celebrations.',
          om: 'Ayyaanota akka Irreechaa, Masqalaa, Cuuphaa fi Fichee-Cambaalaallaa.',
          am: 'እንደ መስቀል፣ ጥምቀት፣ ኢሬቻ እና ፊቼ ጫምባላላ ያሉ ማራኪ የህዝብ በዓላት።',
        },
      },
      {
        name: { en: 'Traditional Arts & Crafts', om: 'Hojii Harkaa fi Aartii', am: 'ባህላዊ ጥበባትና እደ-ጥበብ' },
        slug: 'arts-crafts',
        icon: 'brush',
        description: {
          en: 'Handloom weaving, pottery, silver filigree crosses, leatherwork, and basketry.',
          om: 'Hojii fooyyee uffataa, dhoqee, fannoo fi qodaa aadaa.',
          am: 'የሸማ ስራ፣ የሸክላ ስራ፣ የብር መስቀሎች ጥበብ እና የሰበዝ እደ-ጥበባት።',
        },
      },
      {
        name: { en: 'Languages & Literature', om: 'Afaanota fi Barreeffama', am: 'ቋንቋዎችና ሥነ-ጽሑፍ' },
        slug: 'languages-literature',
        icon: 'book-open',
        description: {
          en: 'The ancient Ge’ez script, indigenous alphabets, traditional proverbs, and poetry.',
          om: 'Qubee Ge’ez, afaanota biyyaalessaa, mammaaksota fi og-barruu.',
          am: 'የግዕዝ ፊደላት፣ የብሔረሰቦች ቋንቋዎች፣ ተረቶችና ምሳሌያዊ አነጋገሮች።',
        },
      },
      {
        name: { en: 'Stories & Oral History', om: 'Seenaa Afaanii fi Oduu', am: 'የቃል ታሪክና ተረቶች' },
        slug: 'oral-history',
        icon: 'mic',
        description: {
          en: 'Living memories, folktales, elder narratives, and oral transmissions across generations.',
          om: 'Seenaawwan maanguddootaa, sheekkoo durii fi daddabarsa aadaa afaanii.',
          am: 'ከአባቶች ሲወርድ ሲዋረድ የመጣ የቃል ታሪክ፣ አፈ-ታሪኮች እና ትውስታዎች።',
        },
      },
    ]);

    const findRegion = (code) => regions.find((r) => r.regionCode === code)._id;
    const findCategory = (slug) => categories.find((c) => c.slug === slug)._id;

    console.log('[Seed] Populating authentic Ethiopian heritage records with multi-photo galleries and comprehensive details...');
    const recordsToInsert = mockHeritageRecords.map((mRec) => {
      const copy = { ...mRec };
      delete copy._id;
      return {
        ...copy,
        categoryId: findCategory(mRec.categoryId.slug),
        regionId: findRegion(mRec.regionId.regionCode),
        contributorId: historian._id,
        institutionId: mRec._id === 'rec_lalibela' ? nationalMuseum._id : null,
      };
    });
    const records = await HeritageRecord.insertMany(recordsToInsert);

    console.log('[Seed] Creating oral histories and cultural stories...');
    await Story.insertMany([
      {
        heritageRecordId: records[2]._id, // Coffee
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
        contributorId: historian._id,
      },
      {
        heritageRecordId: records[0]._id, // Lalibela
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
        contributorId: historian._id,
      },
    ]);

    console.log('[Seed] Creating cultural knowledge quizzes...');
    await Quiz.insertMany([
      {
        title: {
          en: 'Ethiopian Cultural Heritage: Beginner Discovery',
          om: 'Qormaata Aadaa Itoophiyaa: Jalqabaa',
          am: 'የኢትዮጵያ ባህልና ቅርስ፡ የመጀመሪያ ደረጃ ፈተና',
        },
        description: {
          en: 'Test your foundational knowledge on Ethiopia’s most celebrated landmarks, traditions, and inventions.',
          om: 'Beekumsa keessan waa’ee seenaa fi aadaa beekamoo Itoophiyaa qoraa.',
          am: 'ስለ ኢትዮጵያ ታዋቂ ቅርሶችና ባህሎች ያለዎትን የመጀመሪያ ደረጃ እውቀት ይፈትሹ።',
        },
        categoryId: findCategory('historical-places'),
        difficulty: 'beginner',
        publicationStatus: 'published',
        createdBy: admin._id,
        questions: [
          {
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
              en: 'King Gebre Mesqel Lalibela oversaw the construction of all eleven rock churches in Roha (now Lalibela) during the Zagwe dynasty.',
              om: 'Mootiin Laalliballaa jaarraa 12ffaa keessa manneen amantaa 11 qotanii ijaaran.',
              am: 'ንጉሥ ገብረ መስቀል ላሊበላ በ12ኛው መቶ ክፍለ ዘመን 11ዱንም አብያተ ክርስቲያናት ከአንድ ወጥ አለት አሳንጿል።',
            },
          },
          {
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
              en: 'Abol is the first and strongest brew, followed by Tona (second pour), and concluded with Bereka (the blessing round).',
              om: 'Marsaan duraa Abol, lammaffaan Toonaa, sadaffaan Barakaa jedhamu.',
              am: 'አቦል የመጀመሪያውና ጠንካራው፣ ቶና ሁለተኛው እንዲሁም በረካ የበረከቱና የማጠቃለያው ዙር ነው።',
            },
          },
          {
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
      {
        title: {
          en: 'Ethiopian Instruments & Music Masterclass',
          om: 'Qormaata Meeshaalee Muuziqaa fi Aartii',
          am: 'የኢትዮጵያ የሙዚቃ መሳሪያዎች ጥልቅ ፈተና',
        },
        description: {
          en: 'Explore the traditional pentatonic scales, acoustic instruments, and sacred notations of Saint Yared.',
          om: 'Waa’ee meeshaalee muuziqaa aadaa fi qinnyoota muuziqaa qoraa.',
          am: 'ስለ ባህላዊ የሙዚቃ መሳሪያዎች እና ቅኝቶች እውቀትዎን ይፈትሹ።',
        },
        categoryId: findCategory('music-arts'),
        difficulty: 'intermediate',
        publicationStatus: 'published',
        createdBy: admin._id,
        questions: [
          {
            questionText: {
              en: 'Which single-stringed bowed instrument is traditionally played by Ethiopian Azmari minstrels?',
              om: 'Meeshaan muuziqaa aadaa harka tokkoo kan Azmaariin taphatu kami?',
              am: 'በአዝማሪዎች የሚዘፈንበት ባለ አንድ ክር ባህላዊ የሙዚቃ መሳሪያ የትኛው ነው?',
            },
            options: [
              { en: 'Masenqo', om: 'Masanqoo', am: 'ማሲንቆ' },
              { en: 'Krar', om: 'Kiraara', am: 'ክራር' },
              { en: 'Washint', om: 'Waashintii', am: 'ዋሽንት' },
              { en: 'Begena', om: 'Baganā', am: 'በገና' },
            ],
            correctAnswerIndex: 0,
            explanation: {
              en: 'The Masenqo has a diamond-shaped resonator covered in goatskin and is played using a horsehair bow.',
              om: 'Masanqoon meeshaa sarara tokkoo qabu kan gogaa re’eetiin uffifamee dha.',
              am: 'ማሲንቆ ከአንድ የፈረስ ጭራ ክር እና ከፍየል ቆዳ የሚሰራ ባለ ድንቅ ዜማ መሳሪያ ነው።',
            },
          },
        ],
      },
    ]);

    console.log('[Seed] Populating 360° virtual tours...');
    const toursToInsert = mockVirtualTours.map((t) => {
      const copy = { ...t };
      delete copy._id;
      delete copy.id;
      return {
        ...copy,
        createdBy: admin._id,
      };
    });
    await VirtualTour.insertMany(toursToInsert);

    console.log('[Seed] Populating contact messages and site settings...');
    const messagesToInsert = mockContactMessages.map((m) => {
      const copy = { ...m };
      delete copy._id;
      return copy;
    });
    await ContactMessage.insertMany(messagesToInsert);

    await SiteSetting.insertMany([
      { key: 'contact_info', value: mockContactInfo, updatedBy: admin._id },
      { key: 'about_page', value: mockAboutContent, updatedBy: admin._id },
    ]);

    console.log('[Seed] Database successfully seeded with rich multilingual heritage data!');
    console.log('--------------------------------------------------');
    console.log('Accounts available for testing:');
    console.log('1. Admin:       admin@heritage360.et       / Admin@123');
    console.log('2. Historian:   historian@heritage360.et   / Historian@123');
    console.log('3. Institution: institution@heritage360.et / Institution@123');
    console.log('4. User:        user@heritage360.et        / User@123');
    console.log('--------------------------------------------------');
  } catch (err) {
    console.error('[Seed] Error during seeding:', err);
  } finally {
    if (disconnectWhenDone) {
      await mongoose.disconnect();
      console.log('[Seed] MongoDB connection closed.');
    }
  }
};

// Auto run if executed directly
if (process.argv[1]?.endsWith('seed.js')) {
  seedDatabase(true);
}

