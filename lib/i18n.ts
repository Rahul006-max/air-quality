import type { Language } from "./types";

export const UI_COPY: Record<
  Language,
  {
    tagline: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaButton: string;
    disclaimer: string;
    offlineBadge: string;
    profileTitle: string;
    cityLabel: string;
    localityLabel: string;
    useLocation: string;
    locating: string;
    homeTypeLabel: string;
    commuteLabel: string;
    fuelLabel: string;
    budgetLabel: string;
    membersLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    aqiTitle: string;
    fetchAqi: string;
    manualOverride: string;
    dominantPollutant: string;
    updatedAt: string;
    planTitle: string;
    riskSummaryTitle: string;
    dailyRoutineTitle: string;
    indoorHacksTitle: string;
    sustainableTitle: string;
    communityTitle: string;
    warningSignsTitle: string;
    withoutAction: string;
    withAction: string;
    approxLabel: string;
    whatIfTitle: string;
    whatIfSubtitle: string;
    exposureScore: string;
    emissionsCut: string;
    chatTitle: string;
    chatPlaceholder: string;
    send: string;
    copyWhatsapp: string;
    copied: string;
    downloadPdf: string;
    emptyStateTitle: string;
    emptyStateBody: string;
  }
> = {
  en: {
    tagline: "GenAI Household Clean-Air Assistant",
    heroTitle: "Breathe Safer Through Severe Smog",
    heroSubtitle:
      "Personalized low-emission daily routines, budget-friendly indoor air hacks, and clear impact estimates for your household.",
    ctaButton: "Get my air plan",
    disclaimer:
      "SmogShield provides general environmental guidance and approximate estimates—not medical diagnosis. Consult a doctor for respiratory symptoms.",
    offlineBadge: "Offline mode (deterministic fallback)",
    profileTitle: "Household Profile",
    cityLabel: "City",
    localityLabel: "Locality / Neighbourhood (optional)",
    useLocation: "Use my location",
    locating: "Locating...",
    homeTypeLabel: "Home Type",
    commuteLabel: "Main Commute",
    fuelLabel: "Cooking Fuel",
    budgetLabel: "Budget",
    membersLabel: "Household Members",
    noteLabel: "Additional Note",
    notePlaceholder: "e.g., Ground floor near main road, 5-year-old walks to bus stop...",
    aqiTitle: "Live Air Quality (Indian NAQI)",
    fetchAqi: "Refresh Live AQI",
    manualOverride: "Manual AQI Override",
    dominantPollutant: "Dominant Pollutant",
    updatedAt: "Updated",
    planTitle: "Your Tailored Air Plan",
    riskSummaryTitle: "Today's Risk Summary",
    dailyRoutineTitle: "Daily Low-Emission Routine",
    indoorHacksTitle: "Indoor Air Quality Hacks",
    sustainableTitle: "Sustainable Alternatives",
    communityTitle: "Community Actions",
    warningSignsTitle: "Warning Signs — Seek Medical Help",
    withoutAction: "Without action",
    withAction: "With action",
    approxLabel: "Approx. estimate",
    whatIfTitle: '"What If?" Simulator',
    whatIfSubtitle:
      "Toggle household choices to see projected exposure & emissions impact.",
    exposureScore: "Projected Exposure",
    emissionsCut: "Household Emissions Cut",
    chatTitle: "Ask SmogShield",
    chatPlaceholder: "Ask about school safety, masks, or purifiers...",
    send: "Send",
    copyWhatsapp: "Copy as WhatsApp message",
    copied: "Copied!",
    downloadPdf: "Download plan as PDF",
    emptyStateTitle: "Ready to build your household plan",
    emptyStateBody:
      "Confirm your city, AQI, and household details on the left, then click “Get my air plan”.",
  },
  hi: {
    tagline: "परिवार के लिए GenAI स्वच्छ वायु सहायक",
    heroTitle: "गंभीर स्मॉग में सुरक्षित सांस लें",
    heroSubtitle:
      "आपके शहर, घर और बजट के अनुसार कम-उत्सर्जन दिनचर्या, इनडोर हवा के उपाय और अनुमानित प्रभाव।",
    ctaButton: "मेरा एयर प्लान बनाएं",
    disclaimer:
      "SmogShield केवल सामान्य पर्यावरणीय मार्गदर्शन और अनुमानित आंकड़े देता है—चिकित्सीय सलाह नहीं। सांस की तकलीफ होने पर डॉक्टर से मिलें।",
    offlineBadge: "ऑफ़लाइन मोड (नियम-आधारित फ़ॉलबैक)",
    profileTitle: "परिवार की जानकारी",
    cityLabel: "शहर",
    localityLabel: "इलाका / मोहल्ला (वैकल्पिक)",
    useLocation: "मेरी लोकेशन चुनें",
    locating: "खोज रहे हैं...",
    homeTypeLabel: "घर का प्रकार",
    commuteLabel: "मुख्य यात्रा",
    fuelLabel: "खाना पकाने का ईंधन",
    budgetLabel: "बजट",
    membersLabel: "परिवार के सदस्य",
    noteLabel: "अतिरिक्त जानकारी",
    notePlaceholder: "जैसे: मुख्य सड़क के पास ग्राउंड फ्लोर, 5 साल का बच्चा...",
    aqiTitle: "लाइव वायु गुणवत्ता (भारतीय NAQI)",
    fetchAqi: "लाइव AQI देखें",
    manualOverride: "मैन्युअल AQI बदलें",
    dominantPollutant: "मुख्य प्रदूषक",
    updatedAt: "अपडेट",
    planTitle: "आपका व्यक्तिगत एयर प्लान",
    riskSummaryTitle: "आज का जोखिम सारांश",
    dailyRoutineTitle: "दैनिक कम-उत्सर्जन दिनचर्या",
    indoorHacksTitle: "घर के अंदर की हवा सुधारने के उपाय",
    sustainableTitle: "टिकाऊ विकल्प",
    communityTitle: "सामुदायिक कदम",
    warningSignsTitle: "चेतावनी के संकेत — डॉक्टर से मिलें",
    withoutAction: "बिना उपाय के",
    withAction: "उपाय के साथ",
    approxLabel: "अनुमानित आंकड़ा",
    whatIfTitle: '"क्या हो अगर?" सिम्युलेटर',
    whatIfSubtitle:
      "बदलाव चुनें और अपने परिवार के संपर्क व उत्सर्जन पर असर देखें।",
    exposureScore: "अनुमानित जोखिम स्कोर",
    emissionsCut: "घरेलू उत्सर्जन में कमी",
    chatTitle: "SmogShield से पूछें",
    chatPlaceholder: "स्कूल, मास्क या प्यूरीफायर के बारे में पूछें...",
    send: "भेजें",
    copyWhatsapp: "WhatsApp संदेश कॉपी करें",
    copied: "कॉपी हो गया!",
    downloadPdf: "PDF के रूप में सेव करें",
    emptyStateTitle: "आपका एयर प्लान बनाने के लिए तैयार",
    emptyStateBody:
      "बाईं ओर अपना शहर, AQI और विवरण जांचें, फिर “मेरा एयर प्लान बनाएं” दबाएं।",
  },
  kn: {
    tagline: "ಕುಟುಂಬಕ್ಕಾಗಿ GenAI ಶುದ್ಧ ಗಾಳಿ ಸಹಾಯಕ",
    heroTitle: "ತೀವ್ರ ಹೊಗೆಯಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಉಸಿರಾಡಿ",
    heroSubtitle:
      "ನಿಮ್ಮ ನಗರ, ಮನೆ ಮತ್ತು ಬಜೆಟ್‌ಗೆ ತಕ್ಕಂತೆ ಕಡಿಮೆ-ಮಾಲಿನ್ಯ ದೈನಂದಿನ ಅಭ್ಯಾಸಗಳು ಮತ್ತು ಒಳಾಂಗಣ ಗಾಳಿ ಉಪಾಯಗಳು.",
    ctaButton: "ನನ್ನ ಏರ್ ಪ್ಲಾನ್ ಪಡೆಯಿರಿ",
    disclaimer:
      "SmogShield ಸಾಮಾನ್ಯ ಪರಿಸರ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಅಂದಾಜುಗಳನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ—ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ. ಉಸಿರಾಟದ ತೊಂದರೆ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
    offlineBadge: "ಆಫ್‌ಲೈನ್ ಮೋಡ್ (ನಿಯಮ-ಆಧಾರಿತ ಫಾಲ್‌ಬ್ಯಾಕ್)",
    profileTitle: "ಕುಟುಂಬದ ವಿವರಗಳು",
    cityLabel: "ನಗರ",
    localityLabel: "ಪ್ರದೇಶ / ಬಡಾವಣೆ (ಐಚ್ಛಿಕ)",
    useLocation: "ನನ್ನ ಸ್ಥಳ ಬಳಸಿ",
    locating: "ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    homeTypeLabel: "ಮನೆಯ ಪ್ರಕಾರ",
    commuteLabel: "ಮುಖ್ಯ ಪ್ರಯಾಣ",
    fuelLabel: "ಅಡುಗೆ ಇಂಧನ",
    budgetLabel: "ಬಜೆಟ್",
    membersLabel: "ಕುಟುಂಬದ ಸದಸ್ಯರು",
    noteLabel: "ಹೆಚ್ಚುವರಿ ಟಿಪ್ಪಣಿ",
    notePlaceholder: "ಉದಾ: ಮುಖ್ಯ ರಸ್ತೆ ಹತ್ತಿರದ ಮನೆ, 5 ವರ್ಷದ ಮಗು...",
    aqiTitle: "ನೇರ ವಾಯು ಗುಣಮಟ್ಟ (ಭಾರತೀಯ NAQI)",
    fetchAqi: "ಲೈವ್ AQI ಪಡೆಯಿರಿ",
    manualOverride: "ಮ್ಯಾನ್ಯುವಲ್ AQI ಬದಲಿಸಿ",
    dominantPollutant: "ಪ್ರಮುಖ ಮಾಲಿನ್ಯಕಾರಕ",
    updatedAt: "ನವೀಕರಿಸಲಾಗಿದೆ",
    planTitle: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಏರ್ ಪ್ಲಾನ್",
    riskSummaryTitle: "ಇಂದಿನ ಅಪಾಯದ ಸಾರಾಂಶ",
    dailyRoutineTitle: "ದೈನಂದಿನ ಕಡಿಮೆ-ಮಾಲಿನ್ಯ ದಿನಚರಿ",
    indoorHacksTitle: "ಒಳಾಂಗಣ ಗಾಳಿ ಶುದ್ಧೀಕರಣ ಉಪಾಯಗಳು",
    sustainableTitle: "ಸುಸ್ಥಿರ ಪರ್ಯಾಯಗಳು",
    communityTitle: "ಸಮುದಾಯ ಕ್ರಮಗಳು",
    warningSignsTitle: "ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು — ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ",
    withoutAction: "ಕ್ರಮವಿಲ್ಲದೆ",
    withAction: "ಕ್ರಮದೊಂದಿಗೆ",
    approxLabel: "ಅಂದಾಜು ಮೌಲ್ಯ",
    whatIfTitle: '"ಒಂದು ವೇಳೆ?" ಸಿಮ್ಯುಲೇಟರ್',
    whatIfSubtitle:
      "ಆಯ್ಕೆಗಳನ್ನು ಬದಲಾಯಿಸಿ ನಿಮ್ಮ ಕುಟುಂಬದ ಅಪಾಯ ಮತ್ತು ಮಾಲಿನ್ಯ ಇಳಿಕೆ ನೋಡಿ.",
    exposureScore: "ಅಂದಾಜು ಅಪಾಯ",
    emissionsCut: "ಮನೆ ಮಾಲಿನ್ಯ ಇಳಿಕೆ",
    chatTitle: "SmogShield ಅನ್ನು ಕೇಳಿ",
    chatPlaceholder: "ಶಾಲೆ, ಮಾಸ್ಕ್ ಅಥವಾ ಪ್ಯೂರಿಫೈಯರ್ ಬಗ್ಗೆ ಕೇಳಿ...",
    send: "ಕಳುಹಿಸಿ",
    copyWhatsapp: "WhatsApp ಸಂದೇಶ ನಕಲಿಸಿ",
    copied: "ನಕಲಿಸಲಾಗಿದೆ!",
    downloadPdf: "PDF ಆಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    emptyStateTitle: "ನಿಮ್ಮ ಏರ್ ಪ್ಲಾನ್ ರಚಿಸಲು ಸಿದ್ಧವಾಗಿದೆ",
    emptyStateBody:
      "ಎಡಭಾಗದಲ್ಲಿ ನಿಮ್ಮ ನಗರ, AQI ಮತ್ತು ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ನಂತರ “ನನ್ನ ಏರ್ ಪ್ಲಾನ್ ಪಡೆಯಿರಿ” ಕ್ಲಿಕ್ ಮಾಡಿ.",
  },
};
