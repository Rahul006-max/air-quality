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
    aqiHint: string;
    dominantPollutant: string;
    lastUpdated: string;
    justNow: string;
    healthNoteGood: string;
    healthNoteModerate: string;
    healthNotePoor: string;
    planTitle: string;
    doFirstTitle: string;
    tabMorning: string;
    tabDaytime: string;
    tabEvening: string;
    tabHome: string;
    tabCommunity: string;
    seeImpact: string;
    hideImpact: string;
    exposureUnit: string;
    riskSummaryTitle: string;
    warningSignsTitle: string;
    withoutAction: string;
    withAction: string;
    approxLabel: string;
    whatIfTitle: string;
    whatIfSubtitle: string;
    whatIfEmpty: string;
    whatIfRetry: string;
    exposureScore: string;
    emissionsCut: string;
    chatTitle: string;
    chatPlaceholder: string;
    chatTyping: string;
    send: string;
    copyWhatsapp: string;
    copied: string;
    downloadPdf: string;
  }
> = {
  en: {
    tagline: "Household clean-air assistant",
    heroTitle: "Breathe easier, even on smoggy days",
    heroSubtitle:
      "Simple daily habits, low-cost indoor fixes, and a clear estimate of how much each one cuts your family's exposure.",
    ctaButton: "Get my air plan",
    disclaimer:
      "SmogShield provides general environmental guidance and approximate estimates, not medical diagnosis. Consult a doctor for respiratory symptoms.",
    offlineBadge: "Offline mode",
    profileTitle: "Your household",
    cityLabel: "City",
    localityLabel: "Locality or neighbourhood (optional)",
    useLocation: "Use my location",
    locating: "Locating...",
    homeTypeLabel: "Home type",
    commuteLabel: "Main commute",
    fuelLabel: "Cooking fuel",
    budgetLabel: "Budget",
    membersLabel: "Household members",
    noteLabel: "Additional note",
    notePlaceholder: "e.g., Ground floor near main road, 5-year-old walks to bus stop...",
    aqiTitle: "Air quality now",
    fetchAqi: "Refresh",
    manualOverride: "Adjust AQI manually",
    aqiHint: "Drag the slider to simulate different air quality levels.",
    dominantPollutant: "Main pollutant",
    lastUpdated: "Last updated",
    justNow: "Just now",
    healthNoteGood: "Air is clean today—safe for outdoor walks and open windows.",
    healthNoteModerate: "Sensitive groups should limit time near busy traffic roads.",
    healthNotePoor: "High particulate load—use N95/FFP2 masks outdoors and filter indoor air.",
    planTitle: "Your tailored air plan",
    doFirstTitle: "Do these 3 first",
    tabMorning: "Morning",
    tabDaytime: "Daytime",
    tabEvening: "Evening",
    tabHome: "Home",
    tabCommunity: "Community",
    seeImpact: "See impact",
    hideImpact: "Hide impact",
    exposureUnit: "Relative exposure index, 0–100",
    riskSummaryTitle: "Today's risk summary",
    warningSignsTitle: "When to see a doctor",
    withoutAction: "Without action",
    withAction: "With action",
    approxLabel: "Rule-based estimate",
    whatIfTitle: "What if you…",
    whatIfSubtitle:
      "Toggle household choices to see projected exposure (combined multiplicatively, capped at 85%).",
    whatIfEmpty: "Select one or more actions above to estimate your household's exposure drop.",
    whatIfRetry: "Retry summary",
    exposureScore: "Relative exposure index (0–100)",
    emissionsCut: "Weekly household emissions cut",
    chatTitle: "Ask SmogShield",
    chatPlaceholder: "Ask about school safety, masks, or purifiers...",
    chatTyping: "SmogShield is typing…",
    send: "Send",
    copyWhatsapp: "Copy as WhatsApp message",
    copied: "Copied",
    downloadPdf: "Download plan as PDF",
  },
  hi: {
    tagline: "परिवार के लिए स्वच्छ वायु सहायक",
    heroTitle: "धुंध भरे दिनों में भी आसानी से सांस लें",
    heroSubtitle:
      "आसान दैनिक आदतें, कम-खर्च घरेलू उपाय, और हर कदम से परिवार के जोखिम में कमी का स्पष्ट अनुमान।",
    ctaButton: "मेरा एयर प्लान बनाएं",
    disclaimer:
      "SmogShield केवल सामान्य पर्यावरणीय मार्गदर्शन और अनुमानित आंकड़े देता है, चिकित्सीय सलाह नहीं। सांस की तकलीफ होने पर डॉक्टर से मिलें।",
    offlineBadge: "ऑफ़लाइन मोड",
    profileTitle: "आपका परिवार",
    cityLabel: "शहर",
    localityLabel: "इलाका या मोहल्ला (वैकल्पिक)",
    useLocation: "मेरी लोकेशन चुनें",
    locating: "खोज रहे हैं...",
    homeTypeLabel: "घर का प्रकार",
    commuteLabel: "मुख्य यात्रा",
    fuelLabel: "खाना पकाने का ईंधन",
    budgetLabel: "बजट",
    membersLabel: "परिवार के सदस्य",
    noteLabel: "अतिरिक्त जानकारी",
    notePlaceholder: "जैसे: मुख्य सड़क के पास ग्राउंड फ्लोर, 5 साल का बच्चा...",
    aqiTitle: "अभी की वायु गुणवत्ता",
    fetchAqi: "रीफ़्रेश करें",
    manualOverride: "मैन्युअल AQI बदलें",
    aqiHint: "अलग-अलग वायु गुणवत्ता स्तर देखने के लिए स्लाइडर चलाएं।",
    dominantPollutant: "मुख्य प्रदूषक",
    lastUpdated: "अंतिम अपडेट",
    justNow: "अभी",
    healthNoteGood: "आज हवा साफ है—बाहर टहलने और खिड़कियां खोलने के लिए सुरक्षित।",
    healthNoteModerate: "संवेदनशील लोग व्यस्त सड़कों के पास समय सीमित रखें।",
    healthNotePoor: "प्रदूषण अधिक है—बाहर N95/FFP2 मास्क पहनें और घर की हवा फ़िल्टर करें।",
    planTitle: "आपका व्यक्तिगत एयर प्लान",
    doFirstTitle: "सबसे पहले ये 3 काम करें",
    tabMorning: "सुबह",
    tabDaytime: "दिन",
    tabEvening: "शाम",
    tabHome: "घर",
    tabCommunity: "समुदाय",
    seeImpact: "असर देखें",
    hideImpact: "असर छुपाएं",
    exposureUnit: "सापेक्ष जोखिम सूचकांक, 0–100",
    riskSummaryTitle: "आज का जोखिम सारांश",
    warningSignsTitle: "डॉक्टर को कब दिखाएं",
    withoutAction: "बिना उपाय के",
    withAction: "उपाय के साथ",
    approxLabel: "नियम-आधारित अनुमान",
    whatIfTitle: "क्या हो अगर आप…",
    whatIfSubtitle:
      "बदलाव चुनें और अपने परिवार के जोखिम में कमी देखें (अधिकतम 85%)।",
    whatIfEmpty: "अनुमानित असर देखने के लिए ऊपर कोई विकल्प चुनें।",
    whatIfRetry: "पुनः प्रयास करें",
    exposureScore: "सापेक्ष जोखिम सूचकांक (0–100)",
    emissionsCut: "साप्ताहिक घरेलू उत्सर्जन में कमी",
    chatTitle: "SmogShield से पूछें",
    chatPlaceholder: "स्कूल, मास्क या प्यूरीफायर के बारे में पूछें...",
    chatTyping: "SmogShield लिख रहा है…",
    send: "भेजें",
    copyWhatsapp: "WhatsApp संदेश कॉपी करें",
    copied: "कॉपी हो गया",
    downloadPdf: "PDF के रूप में सेव करें",
  },
  kn: {
    tagline: "ಕುಟುಂಬಕ್ಕಾಗಿ ಶುದ್ಧ ಗಾಳಿ ಸಹಾಯಕ",
    heroTitle: "ಹೊಗೆಯ ದಿನಗಳಲ್ಲೂ ಸುಲಭವಾಗಿ ಉಸಿರಾಡಿ",
    heroSubtitle:
      "ಸರಳ ದೈನಂದಿನ ಅಭ್ಯಾಸಗಳು, ಕಡಿಮೆ-ವೆಚ್ಚದ ಒಳಾಂಗಣ ಉಪಾಯಗಳು ಮತ್ತು ಕುಟುಂಬದ ಅಪಾಯ ಇಳಿಕೆಯ ಸ್ಪಷ್ಟ ಅಂದಾಜು.",
    ctaButton: "ನನ್ನ ಏರ್ ಪ್ಲಾನ್ ಪಡೆಯಿರಿ",
    disclaimer:
      "SmogShield ಸಾಮಾನ್ಯ ಪರಿಸರ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಅಂದಾಜುಗಳನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ, ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ. ಉಸಿರಾಟದ ತೊಂದರೆ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
    offlineBadge: "ಆಫ್‌ಲೈನ್ ಮೋಡ್",
    profileTitle: "ನಿಮ್ಮ ಕುಟುಂಬ",
    cityLabel: "ನಗರ",
    localityLabel: "ಪ್ರದೇಶ ಅಥವಾ ಬಡಾವಣೆ (ಐಚ್ಛಿಕ)",
    useLocation: "ನನ್ನ ಸ್ಥಳ ಬಳಸಿ",
    locating: "ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    homeTypeLabel: "ಮನೆಯ ಪ್ರಕಾರ",
    commuteLabel: "ಮುಖ್ಯ ಪ್ರಯಾಣ",
    fuelLabel: "ಅಡುಗೆ ಇಂಧನ",
    budgetLabel: "ಬಜೆಟ್",
    membersLabel: "ಕುಟುಂಬದ ಸದಸ್ಯರು",
    noteLabel: "ಹೆಚ್ಚುವರಿ ಟಿಪ್ಪಣಿ",
    notePlaceholder: "ಉದಾ: ಮುಖ್ಯ ರಸ್ತೆ ಹತ್ತಿರದ ಮನೆ, 5 ವರ್ಷದ ಮಗು...",
    aqiTitle: "ಈಗಿನ ವಾಯು ಗುಣಮಟ್ಟ",
    fetchAqi: "ರಿಫ್ರೆಶ್",
    manualOverride: "ಮ್ಯಾನ್ಯುವಲ್ AQI ಬದಲಿಸಿ",
    aqiHint: "ವಿವಿಧ ವಾಯು ಗುಣಮಟ್ಟದ ಮಟ್ಟಗಳನ್ನು ಪರೀಕ್ಷಿಸಲು ಸ್ಲೈಡರ್ ಎಳೆಯಿರಿ.",
    dominantPollutant: "ಪ್ರಮುಖ ಮಾಲಿನ್ಯಕಾರಕ",
    lastUpdated: "ಕೊನೆಯ ನವೀಕರಣ",
    justNow: "ಈಗಷ್ಟೇ",
    healthNoteGood: "ಇಂದು ಗಾಳಿ ಶುದ್ಧವಾಗಿದೆ—ಹೊರಾಂಗಣ ನಡಿಗೆಗೆ ಸುರಕ್ಷಿತವಾಗಿದೆ.",
    healthNoteModerate: "ಸಂವೇದನಾಶೀಲರು ವಾಹನ ದಟ್ಟಣೆಯ ರಸ್ತೆಗಳ ಹತ್ತಿರ ಸಮಯ ಕಡಿಮೆ ಮಾಡಿ.",
    healthNotePoor: "ಮಾಲಿನ್ಯ ಹೆಚ್ಚಿದೆ—ಹೊರಗೆ N95/FFP2 ಮಾಸ್ಕ್ ಧರಿಸಿ ಮತ್ತು ಒಳಾಂಗಣ ಗಾಳಿ ಶುದ್ಧೀಕರಿಸಿ.",
    planTitle: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಏರ್ ಪ್ಲಾನ್",
    doFirstTitle: "ಮೊದಲು ಈ 3 ಮಾಡಿ",
    tabMorning: "ಬೆಳಿಗ್ಗೆ",
    tabDaytime: "ಹಗಲು",
    tabEvening: "ಸಂಜೆ",
    tabHome: "ಮನೆ",
    tabCommunity: "ಸಮುದಾಯ",
    seeImpact: "ಪರಿಣಾಮ ನೋಡಿ",
    hideImpact: "ಪರಿಣಾಮ ಮರೆಮಾಡಿ",
    exposureUnit: "ಸಾಪೇಕ್ಷ ಅಪಾಯ ಸೂಚ್ಯಂಕ, 0–100",
    riskSummaryTitle: "ಇಂದಿನ ಅಪಾಯದ ಸಾರಾಂಶ",
    warningSignsTitle: "ವೈದ್ಯರನ್ನು ಯಾವಾಗ ಭೇಟಿ ಮಾಡಬೇಕು",
    withoutAction: "ಕ್ರಮವಿಲ್ಲದೆ",
    withAction: "ಕ್ರಮದೊಂದಿಗೆ",
    approxLabel: "ನಿಯಮ-ಆಧಾರಿತ ಅಂದಾಜು",
    whatIfTitle: "ಒಂದು ವೇಳೆ ನೀವು…",
    whatIfSubtitle:
      "ಆಯ್ಕೆಗಳನ್ನು ಬದಲಾಯಿಸಿ ಅಪಾಯ ಇಳಿಕೆ ನೋಡಿ (ಗರಿಷ್ಠ 85%).",
    whatIfEmpty: "ಅಂದಾಜು ನೋಡಲು ಮೇಲೆ ಒಂದು ಅಥವಾ ಹೆಚ್ಚಿನ ಆಯ್ಕೆಗಳನ್ನು ಆರಿಸಿ.",
    whatIfRetry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    exposureScore: "ಸಾಪೇಕ್ಷ ಅಪಾಯ ಸೂಚ್ಯಂಕ (0–100)",
    emissionsCut: "ವಾರದ ಮನೆ ಮಾಲಿನ್ಯ ಇಳಿಕೆ",
    chatTitle: "SmogShield ಅನ್ನು ಕೇಳಿ",
    chatPlaceholder: "ಶಾಲೆ, ಮಾಸ್ಕ್ ಅಥವಾ ಪ್ಯೂರಿಫೈಯರ್ ಬಗ್ಗೆ ಕೇಳಿ...",
    chatTyping: "SmogShield ಟೈಪ್ ಮಾಡುತ್ತಿದೆ…",
    send: "ಕಳುಹಿಸಿ",
    copyWhatsapp: "WhatsApp ಸಂದೇಶ ನಕಲಿಸಿ",
    copied: "ನಕಲಿಸಲಾಗಿದೆ",
    downloadPdf: "PDF ಆಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
  },
};
