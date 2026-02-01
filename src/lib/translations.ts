export type Language = "en" | "hi" | "ta" | "te" | "bn";

export interface Translations {
  appName: string;
  sos: string;
  holdForSOS: string;
  release: string;
  sending: string;
  contacts: string;
  settings: string;
  addContact: string;
  emergencyContacts: string;
  noContacts: string;
  addFirstContact: string;
  name: string;
  phone: string;
  save: string;
  cancel: string;
  delete: string;
  edit: string;
  language: string;
  silentMode: string;
  silentModeDesc: string;
  sosSound: string;
  sosSoundDesc: string;
  callPolice: string;
  callAmbulance: string;
  shareLocation: string;
  locationShared: string;
  sosTriggered: string;
  callingContact: string;
  sendingSMS: string;
  onboarding: {
    welcome: string;
    step1: string;
    step2: string;
    step3: string;
    getStarted: string;
    next: string;
    skip: string;
  };
  emergencyNumbers: string;
  police: string;
  ambulance: string;
  women: string;
  fire: string;
  // Map translations
  yourLocation: string;
  refreshLocation: string;
  locationError: string;
  gettingLocation: string;
  // Missing person translations
  missingPerson: string;
  reportMissing: string;
  personName: string;
  age: string;
  description: string;
  lastSeenLocation: string;
  contactNumber: string;
  shareAlert: string;
  alertShared: string;
  fillDetails: string;
  quickAlert: string;
  // Navigation
  home: string;
  missing: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: "SOS Safety",
    sos: "SOS",
    holdForSOS: "HOLD FOR SOS",
    release: "RELEASE TO SEND",
    sending: "SENDING...",
    contacts: "Contacts",
    settings: "Settings",
    addContact: "Add Contact",
    emergencyContacts: "Emergency Contacts",
    noContacts: "No contacts added",
    addFirstContact: "Add your first emergency contact",
    name: "Name",
    phone: "Phone Number",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    language: "Language",
    silentMode: "Silent SOS",
    silentModeDesc: "Send alerts without sound",
    sosSound: "SOS Alarm Sound",
    sosSoundDesc: "Play loud sound when SOS triggered",
    callPolice: "Call Police",
    callAmbulance: "Call Ambulance",
    shareLocation: "Share Location",
    locationShared: "Location shared!",
    sosTriggered: "SOS Triggered!",
    callingContact: "Calling emergency contact...",
    sendingSMS: "Sending SMS alert...",
    onboarding: {
      welcome: "Welcome to SOS Safety",
      step1: "Press the big SOS button when you need help",
      step2: "Add emergency contacts who will receive your alerts",
      step3: "Your location will be shared automatically",
      getStarted: "Get Started",
      next: "Next",
      skip: "Skip",
    },
    emergencyNumbers: "Emergency Numbers",
    police: "Police",
    ambulance: "Ambulance",
    women: "Women Helpline",
    fire: "Fire",
    yourLocation: "Your Location",
    refreshLocation: "Refresh",
    locationError: "Cannot get location",
    gettingLocation: "Getting location...",
    missingPerson: "Missing Person Alert",
    reportMissing: "Report Missing Person",
    personName: "Person's Name",
    age: "Age",
    description: "Description",
    lastSeenLocation: "Last Seen Location",
    contactNumber: "Contact Number",
    shareAlert: "Share Alert",
    alertShared: "Alert shared!",
    fillDetails: "Please fill name and contact",
    quickAlert: "Quick Missing Alert",
    home: "Home",
    missing: "Missing",
  },
  hi: {
    appName: "SOS सुरक्षा",
    sos: "SOS",
    holdForSOS: "SOS के लिए दबाएं",
    release: "भेजने के लिए छोड़ें",
    sending: "भेज रहा है...",
    contacts: "संपर्क",
    settings: "सेटिंग्स",
    addContact: "संपर्क जोड़ें",
    emergencyContacts: "आपातकालीन संपर्क",
    noContacts: "कोई संपर्क नहीं",
    addFirstContact: "अपना पहला आपातकालीन संपर्क जोड़ें",
    name: "नाम",
    phone: "फोन नंबर",
    save: "सहेजें",
    cancel: "रद्द करें",
    delete: "हटाएं",
    edit: "संपादित करें",
    language: "भाषा",
    silentMode: "साइलेंट SOS",
    silentModeDesc: "बिना आवाज़ के अलर्ट भेजें",
    sosSound: "SOS अलार्म",
    sosSoundDesc: "SOS पर तेज़ आवाज़ बजाएं",
    callPolice: "पुलिस को कॉल करें",
    callAmbulance: "एम्बुलेंस बुलाएं",
    shareLocation: "स्थान साझा करें",
    locationShared: "स्थान साझा किया गया!",
    sosTriggered: "SOS सक्रिय!",
    callingContact: "आपातकालीन संपर्क को कॉल कर रहा है...",
    sendingSMS: "SMS अलर्ट भेज रहा है...",
    onboarding: {
      welcome: "SOS सुरक्षा में आपका स्वागत है",
      step1: "जब आपको मदद चाहिए तो बड़ा SOS बटन दबाएं",
      step2: "आपातकालीन संपर्क जोड़ें जो आपके अलर्ट प्राप्त करेंगे",
      step3: "आपका स्थान स्वचालित रूप से साझा किया जाएगा",
      getStarted: "शुरू करें",
      next: "अगला",
      skip: "छोड़ें",
    },
    emergencyNumbers: "आपातकालीन नंबर",
    police: "पुलिस",
    ambulance: "एम्बुलेंस",
    women: "महिला हेल्पलाइन",
    fire: "अग्निशमन",
    yourLocation: "आपका स्थान",
    refreshLocation: "रिफ्रेश",
    locationError: "स्थान नहीं मिला",
    gettingLocation: "स्थान प्राप्त कर रहे हैं...",
    missingPerson: "लापता व्यक्ति अलर्ट",
    reportMissing: "लापता व्यक्ति की रिपोर्ट",
    personName: "व्यक्ति का नाम",
    age: "उम्र",
    description: "विवरण",
    lastSeenLocation: "आखिरी बार देखा गया",
    contactNumber: "संपर्क नंबर",
    shareAlert: "अलर्ट शेयर करें",
    alertShared: "अलर्ट शेयर हो गया!",
    fillDetails: "कृपया नाम और संपर्क भरें",
    quickAlert: "त्वरित लापता अलर्ट",
    home: "होम",
    missing: "लापता",
  },
  ta: {
    appName: "SOS பாதுகாப்பு",
    sos: "SOS",
    holdForSOS: "SOS க்கு அழுத்தவும்",
    release: "அனுப்ப விடுங்கள்",
    sending: "அனுப்புகிறது...",
    contacts: "தொடர்புகள்",
    settings: "அமைப்புகள்",
    addContact: "தொடர்பு சேர்",
    emergencyContacts: "அவசர தொடர்புகள்",
    noContacts: "தொடர்புகள் இல்லை",
    addFirstContact: "முதல் அவசர தொடர்பை சேர்க்கவும்",
    name: "பெயர்",
    phone: "தொலைபேசி எண்",
    save: "சேமி",
    cancel: "ரத்து",
    delete: "நீக்கு",
    edit: "திருத்து",
    language: "மொழி",
    silentMode: "அமைதி SOS",
    silentModeDesc: "ஒலி இல்லாமல் எச்சரிக்கை",
    sosSound: "SOS அலாரம்",
    sosSoundDesc: "SOS இல் சத்தமான ஒலி",
    callPolice: "காவல்துறை அழைப்பு",
    callAmbulance: "ஆம்புலன்ஸ் அழைப்பு",
    shareLocation: "இருப்பிடம் பகிர்",
    locationShared: "இருப்பிடம் பகிரப்பட்டது!",
    sosTriggered: "SOS செயல்படுத்தப்பட்டது!",
    callingContact: "அவசர தொடர்பை அழைக்கிறது...",
    sendingSMS: "SMS எச்சரிக்கை அனுப்புகிறது...",
    onboarding: {
      welcome: "SOS பாதுகாப்புக்கு வரவேற்கிறோம்",
      step1: "உதவி தேவைப்படும்போது பெரிய SOS பொத்தானை அழுத்தவும்",
      step2: "உங்கள் எச்சரிக்கைகளைப் பெறும் அவசர தொடர்புகளைச் சேர்க்கவும்",
      step3: "உங்கள் இருப்பிடம் தானாகவே பகிரப்படும்",
      getStarted: "தொடங்கு",
      next: "அடுத்து",
      skip: "தவிர்",
    },
    emergencyNumbers: "அவசர எண்கள்",
    police: "காவல்துறை",
    ambulance: "ஆம்புலன்ஸ்",
    women: "பெண்கள் ஹெல்ப்லைன்",
    fire: "தீயணைப்பு",
    yourLocation: "உங்கள் இருப்பிடம்",
    refreshLocation: "புதுப்பி",
    locationError: "இருப்பிடம் கிடைக்கவில்லை",
    gettingLocation: "இருப்பிடம் பெறுகிறது...",
    missingPerson: "காணாமல் போனவர் எச்சரிக்கை",
    reportMissing: "காணாமல் போனவரை புகார்",
    personName: "நபரின் பெயர்",
    age: "வயது",
    description: "விவரம்",
    lastSeenLocation: "கடைசியாக பார்த்த இடம்",
    contactNumber: "தொடர்பு எண்",
    shareAlert: "எச்சரிக்கை பகிர்",
    alertShared: "எச்சரிக்கை பகிரப்பட்டது!",
    fillDetails: "பெயர் மற்றும் தொடர்பு நிரப்பவும்",
    quickAlert: "விரைவு காணாமல் எச்சரிக்கை",
    home: "முகப்பு",
    missing: "காணாமல்",
  },
  te: {
    appName: "SOS భద్రత",
    sos: "SOS",
    holdForSOS: "SOS కోసం నొక్కండి",
    release: "పంపడానికి వదలండి",
    sending: "పంపుతోంది...",
    contacts: "పరిచయాలు",
    settings: "సెట్టింగ్‌లు",
    addContact: "పరిచయం జోడించు",
    emergencyContacts: "అత్యవసర పరిచయాలు",
    noContacts: "పరిచయాలు లేవు",
    addFirstContact: "మీ మొదటి అత్యవసర పరిచయాన్ని జోడించండి",
    name: "పేరు",
    phone: "ఫోన్ నంబర్",
    save: "సేవ్",
    cancel: "రద్దు",
    delete: "తొలగించు",
    edit: "సవరించు",
    language: "భాష",
    silentMode: "సైలెంట్ SOS",
    silentModeDesc: "శబ్దం లేకుండా హెచ్చరికలు",
    sosSound: "SOS అలారం",
    sosSoundDesc: "SOS లో పెద్ద శబ్దం",
    callPolice: "పోలీసులకు కాల్",
    callAmbulance: "అంబులెన్స్ కాల్",
    shareLocation: "స్థానం షేర్",
    locationShared: "స్థానం షేర్ చేయబడింది!",
    sosTriggered: "SOS యాక్టివేట్!",
    callingContact: "అత్యవసర పరిచయాన్ని కాల్ చేస్తోంది...",
    sendingSMS: "SMS హెచ్చరిక పంపుతోంది...",
    onboarding: {
      welcome: "SOS భద్రతకు స్వాగతం",
      step1: "సహాయం అవసరమైనప్పుడు పెద్ద SOS బటన్ నొక్కండి",
      step2: "మీ హెచ్చరికలను అందుకునే అత్యవసర పరిచయాలను జోడించండి",
      step3: "మీ స్థానం స్వయంచాలకంగా షేర్ చేయబడుతుంది",
      getStarted: "ప్రారంభించు",
      next: "తదుపరి",
      skip: "దాటవేయి",
    },
    emergencyNumbers: "అత్యవసర నంబర్లు",
    police: "పోలీసులు",
    ambulance: "అంబులెన్స్",
    women: "మహిళా హెల్ప్‌లైన్",
    fire: "అగ్నిమాపక",
    yourLocation: "మీ స్థానం",
    refreshLocation: "రిఫ్రెష్",
    locationError: "స్థానం లభ్యం కాలేదు",
    gettingLocation: "స్థానం పొందుతోంది...",
    missingPerson: "తప్పిపోయిన వ్యక్తి హెచ్చరిక",
    reportMissing: "తప్పిపోయినట్లు రిపోర్ట్",
    personName: "వ్యక్తి పేరు",
    age: "వయస్సు",
    description: "వివరణ",
    lastSeenLocation: "చివరిగా చూసిన ప్రదేశం",
    contactNumber: "సంప్రదింపు నంబర్",
    shareAlert: "హెచ్చరిక షేర్",
    alertShared: "హెచ్చరిక షేర్ చేయబడింది!",
    fillDetails: "పేరు మరియు సంప్రదింపు నింపండి",
    quickAlert: "త్వరిత తప్పిపోయిన హెచ్చరిక",
    home: "హోమ్",
    missing: "తప్పిపోయిన",
  },
  bn: {
    appName: "SOS নিরাপত্তা",
    sos: "SOS",
    holdForSOS: "SOS এর জন্য চাপুন",
    release: "পাঠাতে ছেড়ে দিন",
    sending: "পাঠানো হচ্ছে...",
    contacts: "পরিচিতি",
    settings: "সেটিংস",
    addContact: "পরিচিতি যোগ করুন",
    emergencyContacts: "জরুরি পরিচিতি",
    noContacts: "কোনো পরিচিতি নেই",
    addFirstContact: "আপনার প্রথম জরুরি পরিচিতি যোগ করুন",
    name: "নাম",
    phone: "ফোন নম্বর",
    save: "সংরক্ষণ",
    cancel: "বাতিল",
    delete: "মুছুন",
    edit: "সম্পাদনা",
    language: "ভাষা",
    silentMode: "নীরব SOS",
    silentModeDesc: "শব্দ ছাড়া সতর্কতা পাঠান",
    sosSound: "SOS অ্যালার্ম",
    sosSoundDesc: "SOS এ জোরে শব্দ করুন",
    callPolice: "পুলিশ কল করুন",
    callAmbulance: "অ্যাম্বুলেন্স কল করুন",
    shareLocation: "অবস্থান শেয়ার করুন",
    locationShared: "অবস্থান শেয়ার হয়েছে!",
    sosTriggered: "SOS সক্রিয়!",
    callingContact: "জরুরি পরিচিতিতে কল করা হচ্ছে...",
    sendingSMS: "SMS সতর্কতা পাঠানো হচ্ছে...",
    onboarding: {
      welcome: "SOS নিরাপত্তায় স্বাগতম",
      step1: "সাহায্য প্রয়োজন হলে বড় SOS বোতাম টিপুন",
      step2: "জরুরি পরিচিতি যোগ করুন যারা আপনার সতর্কতা পাবেন",
      step3: "আপনার অবস্থান স্বয়ংক্রিয়ভাবে শেয়ার হবে",
      getStarted: "শুরু করুন",
      next: "পরবর্তী",
      skip: "এড়িয়ে যান",
    },
    emergencyNumbers: "জরুরি নম্বর",
    police: "পুলিশ",
    ambulance: "অ্যাম্বুলেন্স",
    women: "মহিলা হেল্পলাইন",
    fire: "অগ্নিনির্বাপক",
    yourLocation: "আপনার অবস্থান",
    refreshLocation: "রিফ্রেশ",
    locationError: "অবস্থান পাওয়া যায়নি",
    gettingLocation: "অবস্থান পাচ্ছে...",
    missingPerson: "নিখোঁজ ব্যক্তি সতর্কতা",
    reportMissing: "নিখোঁজ রিপোর্ট করুন",
    personName: "ব্যক্তির নাম",
    age: "বয়স",
    description: "বিবরণ",
    lastSeenLocation: "শেষ দেখা স্থান",
    contactNumber: "যোগাযোগ নম্বর",
    shareAlert: "সতর্কতা শেয়ার",
    alertShared: "সতর্কতা শেয়ার হয়েছে!",
    fillDetails: "নাম এবং যোগাযোগ পূরণ করুন",
    quickAlert: "দ্রুত নিখোঁজ সতর্কতা",
    home: "হোম",
    missing: "নিখোঁজ",
  },
};

export const languageNames: Record<Language, string> = {
  en: "English",
  hi: "हिंदी",
  ta: "தமிழ்",
  te: "తెలుగు",
  bn: "বাংলা",
};
