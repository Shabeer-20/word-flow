// src/data/languages.js
export const languages = [
  {
    id: 'en',
    name: 'English',
    tts: 'en-US',
    alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
    words: ['Hello', 'Thank you', 'Yes', 'No', 'Goodbye'],
    sentences: [
      'Hello! How are you?',
      'Thank you for your help.',
      'Yes, I understand.',
      'No, I cannot go today.',
      'Goodbye! See you soon.'
    ],
    translations: [
      'ஹலோ! நீங்கள் எப்படி இருக்கிறீர்கள்?',
      'உங்கள் உதவிக்கு நன்றி.',
      'ஆம், நான் புரிந்து கொண்டேன்.',
      'இல்லை, நான் இன்று செல்ல முடியாது.',
      'பிரியாவிடை! விரைவில் சந்திப்போம்.'
    ]
  },

  {
    id: 'es',
    name: 'Spanish',
    tts: 'es-ES',
    alphabet: 'A,B,C,D,E,F,G,H,I,J,K,L,M,N,Ñ,O,P,Q,R,S,T,U,V,W,X,Y,Z'.split(','),
    words: ['Hola', 'Gracias', 'Sí', 'No', 'Adiós'],
    sentences: [
      '¡Hola! ¿Cómo estás?',
      'Gracias por tu ayuda.',
      'Sí, entiendo.',
      'No, no puedo ir hoy.',
      '¡Adiós! Hasta pronto.'
    ],
    translations: [
      'ஹலோ! நீங்கள் எப்படி இருக்கிறீர்கள்?',
      'உங்கள் உதவிக்கு நன்றி.',
      'ஆம், நான் புரிந்து கொண்டேன்.',
      'இல்லை, நான் இன்று செல்ல முடியாது.',
      'பிரியாவிடை! விரைவில் சந்திப்போம்.'
    ],
    dailyTasks: [
      "Hola", "Adiós", "Gracias", "Por favor", "Sí", "No",
      "Buenos días", "Buenas tardes", "Buenas noches", "Me llamo...",
      "¿Cómo estás?", "Estoy bien", "Mucho gusto", "Lo siento",
      "¿Hablas inglés?", "No entiendo", "Ayuda", "Agua", "Comida",
      "¿Dónde está el baño?", "Quiero un café", "La cuenta, por favor",
      "Te quiero", "Feliz cumpleaños", "Salud", "Buen provecho",
      "¿Qué hora es?", "Hoy es un día hermoso", "Me gusta la música",
      "Voy a la playa"
    ],
    dailyTasksTranslations: [
      "Hello", "Goodbye", "Thank you", "Please", "Yes", "No",
      "Good morning", "Good afternoon", "Good night", "My name is...",
      "How are you?", "I am fine", "Nice to meet you", "I'm sorry",
      "Do you speak English?", "I don't understand", "Help", "Water", "Food",
      "Where is the bathroom?", "I want a coffee", "The bill, please",
      "I love you", "Happy birthday", "Cheers", "Enjoy your meal",
      "What time is it?", "Today is a beautiful day", "I like music",
      "I am going to the beach"
    ]
  },

  {
    id: 'hi',
    name: 'Hindi',
    tts: 'hi-IN',
    alphabet: ['अ','आ','इ','ई','उ','ऊ','ए','ऐ','ओ','औ','क','ख','ग','घ','च','छ','ज','झ','ट','ठ','ड','ढ','त','थ','द','ध','न','प','फ','ब','भ','म','य','र','ल','व','श','ष','स','ह'],
    words: ['नमस्ते', 'धन्यवाद', 'हाँ', 'नहीं', 'अलविदा'],
    sentences: [
      'नमस्ते! आप कैसे हैं?',
      'आपकी मदद के लिए धन्यवाद।',
      'हाँ, मैं समझ गया।',
      'नहीं, मैं आज नहीं जा सकता।',
      'अलविदा! जल्दी मिलते हैं।'
    ],
    translations: [
      'Hello! How are you?',
      'Thank you for your help.',
      'Yes, I understand.',
      'No, I cannot go today.',
      'Goodbye! See you soon.'
    ],
    dailyTasks: [
      "नमस्ते", "धन्यवाद", "हाँ", "नहीं", "कृपया", "माफ़ कीजिए",
      "सुप्रभात", "शुभ संध्या", "मेरा नाम...", "आप कैसे हैं?",
      "मैं ठीक हूँ", "आपसे मिलकर खुशी हुई", "क्या आप अंग्रेज़ी बोलते हैं?",
      "मैं नहीं समझता", "पानी", "खाना", "घर", "दोस्त",
      "शौचालय कहाँ है?", "यह कितना का है?", "मुझे यह पसंद है",
      "मैं तुमसे प्यार करता हूँ", "जन्मदिन मुबारक हो", "बिल", "स्वास्थ",
      "अच्छा भोजन", "मुझे संगीत पसंद है", "किताब दिलचस्प है",
      "मैं बाज़ार जा रहा हूँ", "ट्रेन देर से है"
    ],
    dailyTasksTranslations: [
      "Hello", "Thank you", "Yes", "No", "Please", "Excuse me",
      "Good morning", "Good evening", "My name is...", "How are you?",
      "I am fine", "Nice to meet you", "Do you speak English?",
      "I don't understand", "Water", "Food", "Home", "Friend",
      "Where is the toilet?", "How much is this?", "I like this",
      "I love you", "Happy birthday", "The bill", "Health",
      "Good food", "I like music", "The book is interesting",
      "I am going to the market", "The train is late"
    ]
  },

  {
    id: 'ta',
    name: 'Tamil',
    tts: 'ta-IN',
    alphabet: ['அ','ஆ','இ','ஈ','உ','ஊ','எ','ஏ','ஐ','ஒ','ஓ','க','ங','ச','ஞ','ட','ண','த','ந','ப','ம','ய','ர','ல','வ','ழ','ள','ற','ன'],
    words: ['வணக்கம்','நன்றி','ஆம்','இல்லை','பிரியாவிடை'],
    sentences: [
      'வணக்கம்! நீங்கள் எப்படி இருக்கிறீர்கள்?',
      'உங்கள் உதவிக்கு நன்றி.',
      'ஆம், நான் புரிந்துகொண்டேன்.',
      'இல்லை, நான் இன்று செல்ல முடியாது.',
      'பிரியாவிடை! விரைவில் சந்திப்போம்.'
    ],
    translations: [
      'Hello! How are you?',
      'Thank you for your help.',
      'Yes, I understand.',
      'No, I cannot go today.',
      'Goodbye! See you soon.'
    ],
    dailyTasks: [
      "வணக்கம்", "நன்றி", "ஆம்", "இல்லை", "தயவுசெய்து", "மன்னிக்கவும்",
      "காலை வணக்கம்", "மாலை வணக்கம்", "என் பெயர்...", "நீங்கள் எப்படி இருக்கிறீர்கள்?",
      "நான் நலமாக இருக்கிறேன்", "உங்களை சந்தித்ததில் மகிழ்ச்சி", "நீங்கள் ஆங்கிலம் பேசுவீர்களா?",
      "எனக்கு புரியவில்லை", "தண்ணீர்", "உணவு", "வீடு", "நண்பர்",
      "கழிப்பறை எங்கே உள்ளது?", "என்ன விலை?", "எனக்கு இது பிடிக்கும்",
      "நான் உன்னை காதலிக்கிறேன்", "பிறந்தநாள் வாழ்த்துக்கள்", "வாழ்த்துக்கள்",
      "இன்று வானிலை நன்றாக உள்ளது", "நான் தமிழ் கற்றுக் கொள்கிறேன்",
      "நூலகம் மூடப்பட்டுள்ளது", "நாய் விளையாடுகிறது", "படம் எட்டு மணிக்கு தொடங்கும்",
      "நாளை சந்திப்பு உள்ளது"
    ],
    dailyTasksTranslations: [
      "Hello", "Thank you", "Yes", "No", "Please", "Sorry",
      "Good morning", "Good evening", "My name is...", "How are you?",
      "I am fine", "Nice to meet you", "Do you speak English?",
      "I don't understand", "Water", "Food", "Home", "Friend",
      "Where is the toilet?", "What is the price?", "I like this",
      "I love you", "Happy birthday", "Congratulations",
      "The weather is nice today", "I am learning Tamil",
      "The library is closed", "The dog is playing", "The movie starts at eight",
      "I have a meeting tomorrow"
    ]
  },

  // ---------- NEW LANGUAGES ADDED BELOW ----------

  {
    id: 'fr',
    name: 'French',
    tts: 'fr-FR',
    alphabet: 'A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,À,Â,Ç,É,È,Ê,Ë,Î,Ï,Ô,Œ,Ù,Û,Ü,Ÿ'.split(','),
    words: ['Bonjour', 'Merci', 'Oui', 'Non', 'Au revoir'],
    sentences: [
      'Bonjour! Comment ça va?',
      'Merci pour votre aide.',
      'Oui, je comprends.',
      "Non, je ne peux pas y aller aujourd'hui.",
      'Au revoir! À bientôt.'
    ],
    translations: [
      'Hello! How are you?',
      'Thank you for your help.',
      'Yes, I understand.',
      'No, I cannot go today.',
      'Goodbye! See you soon.'
    ],
    dailyTasks: [
      "Bonjour", "Merci", "S'il vous plaît", "Oui", "Non", "Excusez-moi",
      "Bonne journée", "Bonsoir", "Je m'appelle...", "Comment allez-vous?",
      "Je vais bien", "Enchanté", "Parlez-vous anglais?", "Je ne comprends pas",
      "De l'eau", "La nourriture", "Où sont les toilettes?", "Je voudrais un café",
      "L'addition, s'il vous plaît", "J'aime la musique", "Je veux voyager",
      "Le train est en retard", "La bibliothèque est fermée", "Joyeux anniversaire",
      "Félicitations", "Il fait beau aujourd'hui", "Je lis un livre", "La maison est grande",
      "Le film commence à huit heures", "Je dois acheter du pain"
    ],
    dailyTasksTranslations: [
      "Hello", "Thank you", "Please", "Yes", "No", "Excuse me",
      "Have a nice day", "Good evening", "My name is...", "How are you?",
      "I am fine", "Nice to meet you", "Do you speak English?", "I don't understand",
      "Water", "Food", "Where is the toilet?", "I would like a coffee",
      "The bill, please", "I like music", "I want to travel",
      "The train is late", "The library is closed", "Happy birthday",
      "Congratulations", "The weather is nice today", "I am reading a book", "The house is big",
      "The movie starts at eight", "I need to buy bread"
    ]
  },

  {
    id: 'de',
    name: 'German',
    tts: 'de-DE',
    alphabet: 'A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,Ä,Ö,Ü,ß'.split(','),
    words: ['Hallo', 'Danke', 'Ja', 'Nein', 'Auf Wiedersehen'],
    sentences: [
      'Hallo! Wie geht es dir?',
      'Danke für deine Hilfe.',
      'Ja, ich verstehe.',
      'Nein, ich kann heute nicht gehen.',
      'Auf Wiedersehen! Bis bald.'
    ],
    translations: [
      'Hello! How are you?',
      'Thank you for your help.',
      'Yes, I understand.',
      'No, I cannot go today.',
      'Goodbye! See you soon.'
    ],
    dailyTasks: [
      "Hallo", "Danke", "Bitte", "Ja", "Nein", "Entschuldigung",
      "Guten Morgen", "Guten Abend", "Ich heiße...", "Wie geht's?",
      "Mir geht es gut", "Freut mich", "Sprichst du Englisch?", "Ich verstehe nicht",
      "Wasser", "Essen", "Wo ist die Toilette?", "Ich möchte einen Kaffee",
      "Die Rechnung, bitte", "Ich liebe dich", "Frohen Geburtstag", "Der Zug hat Verspätung",
      "Die Bibliothek ist geschlossen", "Das Konzert war toll", "Ich lese ein Buch",
      "Das Wetter ist schön", "Ich möchte die Welt bereisen", "Das Auto braucht Benzin",
      "Ich frühstücke um sieben"
    ],
    dailyTasksTranslations: [
      "Hello", "Thank you", "Please", "Yes", "No", "Sorry",
      "Good morning", "Good evening", "My name is...", "How are you?",
      "I am fine", "Nice to meet you", "Do you speak English?", "I don't understand",
      "Water", "Food", "Where is the toilet?", "I would like a coffee",
      "The bill, please", "I love you", "Happy birthday", "The train is late",
      "The library is closed", "The concert was great", "I am reading a book",
      "The weather is nice", "I want to travel the world", "The car needs petrol",
      "I have breakfast at seven"
    ]
  },

  {
    id: 'ml',
    name: 'Malayalam',
    tts: 'ml-IN',
    alphabet: ['അ','ആ','ഇ','ഈ','ഉ','ഊ','ഋ','എ','ഏ','ഐ','ഒ','ഓ','ക','ഖ','ഗ','ഘ','ച','ഛ','ജ','ഝ','ട','ഠ','ഡ','ഢ','ത','ഥ','ദ','ധ','ന','പ','ഫ','ബ','ഭ','മ','യ','ര','ല','വ','ശ','ഷ','സ','ഹ','ള','ഴ','റ'],
    words: ['നമസ്‌കാരം','നന്ദി','അതെ','അല്ല','വിട'],
    sentences: [
      'നമസ്‌കാരം! നിങ്ങൾ എങ്ങണെയാണ്?',
      'സഹായത്തിനായി നന്ദി.',
      'അതെ, എനിക്ക് മനസിലായി.',
      'അല്ല, ഞാൻ ഇന്ന് പോകാനാവില്ല.',
      'വിട! ഉടൻ കാണാം.'
    ],
    translations: [
      'Hello! How are you?',
      'Thank you for your help.',
      'Yes, I understand.',
      'No, I cannot go today.',
      'Goodbye! See you soon.'
    ],
    dailyTasks: [
      "നമസ്‌കാരം", "നന്ദി", "ദയവായി", "അതെ", "അല്ല", "ക്ഷമിക്കണം",
      "സുപ്രഭാതം", "സായാഹ്നം", "എന്റെ പേര്...", "സുഖമാണോ?",
      "ഞാൻ സുഖമാണ്", "സന്തോഷം", "നിങ്ങൾ ആங்கிலം സംസാരിക്കുമോ?",
      "എനിക്ക് മനസിലായിട്ടില്ല", "വെള്ളം", "ഭക്ഷണം", "വീട്", "സ്നേഹിതന്‍",
      "ശൗചാലയം എവിടെ?", "ഇതിന്റ قیمت", "എനിക്ക് ഇത് ഇഷ്ടമാണ്",
      "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു", "ജന്മദിനാശംസകൾ", "ചെതുതിനുള്ള ആശംസകൾ",
      "ഇന്ന് കാലാവസ്ഥ നല്ലതാണ്", "എനിക്ക് സംഗീതം ഇഷ്ടമാണ്", "ഞാൻ പുസ്തകം വായിക്കുന്നു",
      "ചിത്രം എട്ട് മണിക്ക് തുടങ്ങും", "ഞാൻ വിപണಿಗೆ പോകുന്നു", "ട്രെയിൻ വൈകുന്നു"
    ],
    dailyTasksTranslations: [
      "Hello", "Thank you", "Please", "Yes", "No", "Sorry",
      "Good morning", "Good evening", "My name is...", "How are you?",
      "I am fine", "Nice to meet you", "Do you speak English?", "I don't understand",
      "Water", "Food", "Home", "Friend",
      "Where is the toilet?", "What is the price?", "I like this",
      "I love you", "Happy birthday", "Congratulations",
      "The weather is nice today", "I like music", "I am reading a book",
      "The movie starts at eight", "I am going to the market", "The train is late"
    ]
  },

  {
    id: 'te',
    name: 'Telugu',
    tts: 'te-IN',
    alphabet: ['అ','ఆ','ఇ','ఈ','ఉ','ఊ','ఋ','ఎ','ఏ','ఐ','ఒ','ఓ','క','ఖ','గ','ఘ','ఙ','చ','ఛ','జ','ఝ','ట','ఠ','డ','ఢ','ణ','త','థ','ద','ధ','న','ప','ఫ','బ','భ','మ','య','ర','ల','వ','శ','ష','స','హ','ళ','క్ష','ఱ'],
    words: ['నమస్కారం','ధన్యవాదాలు','అవును','కాదు','వీడ్కోలు'],
    sentences: [
      'నమస్కారం! మీరు ఎలా ఉన్నారు?',
      'మీ సహాయానికి ధన్యవాదాలు.',
      'అవును, నేన 이해 చేసాను.',
      'కాదు, నేను ఈ రోజు వెళ్ళలేను.',
      'వీడ్కోలు! త్వరలో కలుద్దాం.'
    ],
    translations: [
      'Hello! How are you?',
      'Thank you for your help.',
      'Yes, I understand.',
      'No, I cannot go today.',
      'Goodbye! See you soon.'
    ],
    dailyTasks: [
      "నమస్కారం", "ధన్యవాదాలు", "దయచేసి", "అవును", "కాదు", "క్షమించండి",
      "శుభోదయం", "శుభసంధ్య", "నా పేరు...", "మీరు ఎలా ఉన్నారు?",
      "నేను బాగున్నాను", "సంతోషం కలిసిందే", "మీరు ఇంగ్లీష్ మాట్లాడగలరా?",
      "నాకు అర్థం కాలేదు", "నీటిని", "ఆహారం", "ఇల్లు", "జతియుడు",
      "శౌచాలయం ఎక్కడ ఉంది?", "ఇది ఎంత?", "నాకు ఇది ఇష్టం",
      "నేను నిన్ను ప్రేమిస్తున్నాను", "పుట్టినరోజు శుభాకాంక్షలు", "చాలా బాగుంది",
      "వాతావరణం అందంగా ఉంది", "నేను పుస్తకం చదువుతున్నాను", "సినిమా ఆరు గంటలకు మొదలవుతుంది",
      "నేను మార్కెట్ వెళుతున్నాను", "రైలు ఆలస్యంగా ఉంది", "మనం ప్రపంచం తిరగాలని అనుకుంటున్నా"
    ],
    dailyTasksTranslations: [
      "Hello", "Thank you", "Please", "Yes", "No", "Sorry",
      "Good morning", "Good evening", "My name is...", "How are you?",
      "I am fine", "Nice to meet you", "Do you speak English?",
      "I don't understand", "Water", "Food", "Home", "Friend",
      "Where is the toilet?", "How much is this?", "I like this",
      "I love you", "Happy birthday", "Very good",
      "The weather is nice", "I am reading a book", "The movie starts at six",
      "I am going to the market", "The train is late", "I would like to travel the world"
    ]
  },

  {
    id: 'ar',
    name: 'Arabic',
    tts: 'ar-SA',
    alphabet: ['ا','ب','ت','ث','ج','ح','خ','د','ذ','ر','ز','س','ش','ص','ض','ط','ظ','ع','غ','ف','ق','ك','ل','م','ن','ه','و','ي'],
    words: ['مرحبا','شكراً','نعم','لا','مع السلامة'],
    sentences: [
      'مرحبا! كيف حالك؟',
      'شكراً لمساعدتك.',
      'نعم، أفهم.',
      'لا، لا أستطيع الذهاب اليوم.',
      'مع السلامة! أراك قريباً.'
    ],
    translations: [
      'Hello! How are you?',
      'Thank you for your help.',
      'Yes, I understand.',
      'No, I cannot go today.',
      'Goodbye! See you soon.'
    ],
    dailyTasks: [
      "مرحبا", "شكراً", "من فضلك", "نعم", "لا", "عفواً",
      "صباح الخير", "مساء الخير", "اسمي...", "كيف حالك؟",
      "أنا بخير", "سعيد بلقائك", "هل تتكلم الإنجليزية؟", "لا أفهم",
      "ماء", "طعام", "أين الحمام؟", "أريد قهوة",
      "الفاتورة من فضلك", "أحب الموسيقى", "أريد السفر", "القطار متأخر",
      "المكتبة مغلقة", "عيد ميلاد سعيد", "مبروك", "الطقس جميل اليوم",
      "أقرأ كتاباً", "المنزل كبير", "الفيلم يبدأ في الساعة الثامنة", "أحتاج لشراء خبز"
    ],
    dailyTasksTranslations: [
      "Hello", "Thank you", "Please", "Yes", "No", "Excuse me",
      "Good morning", "Good evening", "My name is...", "How are you?",
      "I am fine", "Nice to meet you", "Do you speak English?", "I don't understand",
      "Water", "Food", "Where is the bathroom?", "I want a coffee",
      "The bill, please", "I like music", "I want to travel", "The train is late",
      "The library is closed", "Happy birthday", "Congratulations", "The weather is nice today",
      "I am reading a book", "The house is big", "The film starts at eight", "I need to buy bread"
    ]
  },

  {
    id: 'zh',
    name: 'Mandarin (Pinyin)',
    tts: 'zh-CN',
    // for practical reasons we expose Pinyin letters instead of Hanzi characters in the alphabet UI
    alphabet: 'A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z'.split(','),
    words: ['Nǐ hǎo', 'Xièxie', 'Shì', 'Bù', 'Zàijiàn'],
    sentences: [
      'Nǐ hǎo! Nǐ hǎo ma?',
      'Xièxie nǐ de bāngzhù.',
      'Shì de, wǒ míngbái.',
      'Bù, wǒ jīntiān bùnéng qù.',
      'Zàijiàn! Hěn kuài jiàn.'
    ],
    translations: [
      'Hello! How are you?',
      'Thank you for your help.',
      'Yes, I understand.',
      'No, I cannot go today.',
      'Goodbye! See you soon.'
    ],
    dailyTasks: [
      "Nǐ hǎo", "Zàijiàn", "Xièxie", "Qǐng", "Shì", "Bù",
      "Zǎoshang hǎo", "Wǎnshàng hǎo", "Wǒ jiào...", "Nǐ hǎo ma?",
      "Wǒ hěn hǎo", "Hěn gāoxìng rènshi nǐ", "Nǐ shuō Yīngyǔ ma?",
      "Wǒ bù dǒng", "Shuǐ", "Shíwù", "Xǐshǒujiān zài nǎlǐ?",
      "Wǒ xiǎng yào yì bēi kāfēi", "Mǎidān, qǐng", "Wǒ ài nǐ",
      "Shēngri kuàilè", "Gāosù duì", "Wǒ xiǎng lǚxíng", "Huǒchē chídào",
      "Tushuguǎn guānmén", "Tiānqì hěn hǎo", "Wǒ zài kàn shū", "Diànyǐng bā diǎn kāishǐ",
      "Wǒ xūyào mǎi miànbāo"
    ],
    dailyTasksTranslations: [
      "Hello", "Goodbye", "Thank you", "Please", "Yes", "No",
      "Good morning", "Good evening", "My name is...", "How are you?",
      "I am fine", "Nice to meet you", "Do you speak English?", "I don't understand",
      "Water", "Food", "Where is the bathroom?", "I want a coffee",
      "The bill, please", "I love you", "Happy birthday", "Congratulations",
      "I want to travel", "The train is late", "The library is closed",
      "The weather is nice", "I am reading a book", "The movie starts at eight", "I need to buy bread"
    ]
  }
];
