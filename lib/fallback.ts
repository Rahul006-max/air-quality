import { getImpactFromRule } from "./impact";
import type {
  AirPlan,
  AqiData,
  HouseholdProfile,
  Language,
  WhatIfResult,
} from "./types";

export function generateFallbackPlan(
  profile: HouseholdProfile,
  aqiData: AqiData,
  lang: Language
): AirPlan {
  const city = profile.city || "your city";
  const aqi = aqiData.aqi;
  const isGoodOrSatisfactory = aqi <= 100;
  const isModerate = aqi > 100 && aqi <= 200;
  const hasVulnerable =
    profile.members.children || profile.members.elderly || profile.members.asthma;

  const rVent = getImpactFromRule("ventilation_good", aqi);
  const rPrev = getImpactFromRule("prevention_general", aqi);
  const rPeak = getImpactFromRule("avoid_peak", aqi);
  const rMask = getImpactFromRule("mask_n95", aqi);
  const rPuri = getImpactFromRule("purifier_hepa", aqi);
  const rMop = getImpactFromRule("wet_mop", aqi);
  const rSeal = getImpactFromRule("seal_gaps", aqi);
  const rCook = getImpactFromRule("clean_cooking", aqi);
  const rComm = getImpactFromRule("commute_shift", aqi);

  if (lang === "hi") {
    if (isGoodOrSatisfactory) {
      return {
        riskSummary: `${city} में आज AQI ${aqi} (${aqiData.category}) है—हवा साफ और बाहर जाने के लिए अनुकूल है। ताज़ी हवा के लिए खिड़कियां खोलें और कम-उत्सर्जन आदतों से हवा को साफ बनाए रखें।`,
        dailyRoutine: [
          {
            action: "सुबह या शाम की ताज़ी हवा में बाहर टहलें और बच्चों को खेलने दें",
            why: "साफ AQI में बाहरी गतिविधि सेहत के लिए सुरक्षित और फायदेमंद है।",
            impact: "नियमित बाहरी गतिविधि के लिए सुरक्षित वायु गुणवत्ता।",
            ...rVent,
          },
          {
            action: "दिन में दो बार क्रॉस-वेंटिलेशन के लिए खिड़कियां खोलें",
            why: "ताज़ी बाहरी हवा घर के अंदर की CO2 और रसोई की भाप को बाहर निकालती है।",
            impact: "प्राकृतिक वेंटिलेशन से घर के अंदर की हवा ताज़ी रहती है।",
            ...rVent,
          },
        ],
        indoorHacks: [
          {
            action: "खाना बनाते समय एग्जॉस्ट या चिमनी चलाएं",
            why: "साफ दिनों में भी रसोई का धुआं घर के अंदर कणों को बढ़ा सकता है।",
            impact: "रसोई के धुएं को कमरे में फैलने से रोकता है।",
            ...rCook,
          },
          {
            action: "नियमित गीले कपड़े से पोंछा लगाएं",
            why: "धूल को हवा में उड़ने से रोकने का सबसे आसान तरीका है।",
            impact: "फर्श की धूल को नियंत्रित रखता है।",
            ...rMop,
          },
        ],
        sustainableAlternatives: [
          {
            action: "छोटी दूरी के लिए पैदल, साइकिल या मेट्रो का उपयोग करें",
            why: "कम वाहन उत्सर्जन स्थानीय हवा को साफ रखने में मदद करता है।",
            impact: "दैनिक यात्रा से होने वाला स्थानीय उत्सर्जन कम होता है।",
            ...rComm,
          },
          {
            action: "सूखे पत्तों या कचरे को जलाने के बजाय खाद बनाएं",
            why: "खुले में कचरा जलाना आस-पास के AQI को अचानक खराब कर सकता है।",
            impact: "मोहल्ले में धुएं के स्रोत को रोकता है।",
            ...rPrev,
          },
        ],
        communityActions: [
          {
            action: "RWA ग्रुप में कचरा न जलाने की आदत को बढ़ावा दें",
            why: "साफ दिनों में भी रोकथाम से हवा अच्छी बनी रहती है।",
            impact: "स्थानीय स्तर पर स्वच्छ हवा बनाए रखने में मदद मिलती है।",
            ...rPrev,
          },
          {
            action: "निर्माण सामग्री को ढककर रखने के लिए पड़ोसियों को जागरूक करें",
            why: "खुली धूल सड़क किनारे PM10 को बढ़ाती है।",
            impact: "स्थानीय धूल में कमी आती है।",
            ...rPrev,
          },
        ],
        warningSigns: [
          "बिना कारण लगातार खांसी या सांस लेने में तकलीफ",
          "अस्थमा के लक्षण बढ़ना या सीने में जकड़न",
          "यदि लक्षण बने रहें तो डॉक्टर से सलाह लें",
        ],
      };
    }

    return {
      riskSummary: `${city} में आज AQI ${aqi} (${aqiData.category}) है, जो ${hasVulnerable ? "बच्चों, बुजुर्गों और अस्थमा वाले सदस्यों के लिए जोखिम भरा है" : "बाहरी गतिविधियों में सावधानी की मांग करता है"}। सुबह और शाम के समय प्रदूषण से बचाव के उपाय अपनाएं।`,
      dailyRoutine: [
        {
          action: "सुबह 6–9 बजे और शाम 6–9 बजे भारी बाहरी व्यायाम टालें",
          why: "तापमान व्युत्क्रमण के कारण सुबह और शाम PM2.5 ज़मीन के पास जमा रहता है।",
          impact: "प्रदूषण के चरम घंटों में बाहरी संपर्क से बचाव होता है।",
          ...rPeak,
        },
        {
          action: "बाहर जाते समय अच्छी फिटिंग वाला N95 या FFP2 मास्क पहनें",
          why: "कपड़े या सर्जिकल मास्क PM2.5 से बचाव नहीं करते; केवल N95/FFP2 सूक्ष्म कणों को रोकते हैं।",
          impact: "यात्रा के दौरान सूक्ष्म कणों के सांस में जाने को रोकता है।",
          ...rMask,
        },
        {
          action: "दोपहर 1–3 बजे के बीच केवल 15–20 मिनट खिड़कियां खोलें",
          why: "दोपहर में हवा का फैलाव बेहतर होने से बाहरी हवा तुलनात्मक रूप से कम प्रदूषित होती है।",
          impact: "अनावश्यक धुआं लाए बिना घर की हवा बदलता है।",
          ...rVent,
        },
      ],
      indoorHacks: [
        {
          action:
            profile.budget === "low"
              ? "टेबल फैन + MERV-13 फ़िल्टर से DIY Corsi-Rosenthal बॉक्स बनाएं"
              : "मुख्य बेडरूम में HEPA एयर प्यूरीफायर चलाएं",
          why: "बंद कमरे में लगातार फ़िल्ट्रेशन से PM2.5 स्तर घटता है।",
          impact: "सोने के कमरे की हवा को साफ रखने में मदद करता है।",
          ...rPuri,
        },
        {
          action: "झाड़ू की जगह रोज़ गीले कपड़े से पोंछा लगाएं",
          why: "सूखा झाड़ू जमीन पर जमी धूल को दोबारा हवा में उड़ाता है।",
          impact: "घर के अंदर धूल उड़ने से रोकता है।",
          ...rMop,
        },
        {
          action: "दरवाज़ों और खिड़कियों की दरारों को गीले तौलिए या स्ट्रिप से बंद करें",
          why: "बाहरी धुआं दरारों से कमरे में प्रवेश करता है।",
          impact: "बाहरी धुएं के रिसाव को धीमा करता है।",
          ...rSeal,
        },
      ],
      sustainableAlternatives: [
        {
          action:
            profile.fuel === "wood-biomass"
              ? "लकड़ी/उपले की जगह LPG या इंडक्शन का उपयोग करें"
              : "खाना बनाते समय चिमनी/एग्जॉस्ट चलाएं और ढक्कन ढककर पकाएं",
          why: "रसोई का धुआं घर के अंदर प्रदूषण बढ़ाता है।",
          impact: "घर के अंदर खाना पकाने का धुआं कम होता है।",
          ...rCook,
        },
        {
          action: "निजी वाहन की जगह मेट्रो, बस या कारपूल चुनें",
          why: "कम वाहन यात्रा से सड़क किनारे उत्सर्जन घटता है।",
          impact: "दैनिक यात्रा का उत्सर्जन कम होता है।",
          ...rComm,
        },
      ],
      communityActions: [
        {
          action: "RWA ग्रुप में खुले में कचरा न जलाने की अपील साझा करें",
          why: "खुले में कचरा जलाने से पूरे मोहल्ले का AQI तेजी से बढ़ता है।",
          impact: "स्थानीय धुएं के झोंकों को रोकने में मदद मिलती है।",
          ...rPrev,
        },
        {
          action: "बुजुर्ग और अस्थमा पीड़ित पड़ोसियों को उच्च AQI अलर्ट भेजें",
          why: "समय पर जानकारी मिलने से वे बाहर निकलना टाल सकते हैं।",
          impact: "संवेदनशील पड़ोसियों को समय पर सावधानी बरतने में मदद मिलती है।",
          ...rPrev,
        },
      ],
      warningSigns: [
        "आराम करते समय भी सांस फूलना या घरघराहट होना",
        "सीने में जकड़न, दर्द या लगातार तेज खांसी",
        "अस्थमा इन्हेलर लेने के बाद भी राहत न मिलना — तुरंत डॉक्टर से मिलें",
      ],
    };
  }

  if (lang === "kn") {
    if (isGoodOrSatisfactory) {
      return {
        riskSummary: `${city} ನಲ್ಲಿ ಇಂದು AQI ${aqi} (${aqiData.category}) ಆಗಿದೆ—ಗಾಳಿ ಶುದ್ಧವಾಗಿದ್ದು ಹೊರಾಂಗಣ ಚಟುವಟಿಕೆಗಳಿಗೆ ಉತ್ತಮವಾಗಿದೆ. ಮನೆಯೊಳಗೆ ತಾಜಾ ಗಾಳಿ ಬರಲು ಕಿಟಕಿಗಳನ್ನು ತೆರೆಯಿರಿ.`,
        dailyRoutine: [
          {
            action: "ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಹೊರಾಂಗಣ ನಡಿಗೆ ಮತ್ತು ಮಕ್ಕಳ ಆಟಕ್ಕೆ ಸಮಯ ನೀಡಿ",
            why: "ಶುದ್ಧ AQI ಇರುವಾಗ ಹೊರಾಂಗಣ ವ್ಯಾಯಾಮ ಆರೋಗ್ಯಕ್ಕೆ ಉತ್ತಮವಾಗಿದೆ.",
            impact: "ಸುರಕ್ಷಿತ ಹೊರಾಂಗಣ ಚಟುವಟಿಕೆಗೆ ಉತ್ತಮ ಗಾಳಿ.",
            ...rVent,
          },
          {
            action: "ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ಕಿಟಕಿಗಳನ್ನು ತೆರೆದು ತಾಜಾ ಗಾಳಿ ಒಳಬರಲು ಬಿಡಿ",
            why: "ನೈಸರ್ಗಿಕ ಗಾಳಿಯಾಡುವಿಕೆಯಿಂದ ಒಳಾಂಗಣದ CO2 ಹೊರಹೋಗುತ್ತದೆ.",
            impact: "ಮನೆಯೊಳಗಿನ ಗಾಳಿ ತಾಜಾವಾಗಿರುತ್ತದೆ.",
            ...rVent,
          },
        ],
        indoorHacks: [
          {
            action: "ಅಡುಗೆ ಮಾಡುವಾಗ ಎಕ್ಸಾಸ್ಟ್ ಫ್ಯಾನ್ ಆನ್ ಮಾಡಿ",
            why: "ಶುದ್ಧ ದಿನಗಳಲ್ಲೂ ಅಡುಗೆ ಹೊಗೆ ಒಳಾಂಗಣ ಗಾಳಿಯನ್ನು ಹಾಳುಮಾಡಬಹುದು.",
            impact: "ಅಡುಗೆಮನೆ ಹೊಗೆ ಹರಡುವುದನ್ನು ತಡೆಯುತ್ತದೆ.",
            ...rCook,
          },
          {
            action: "ನಿಯಮಿತವಾಗಿ ಒದ್ದೆ ಬಟ್ಟೆಯಿಂದ ನೆಲ ಒರೆಸಿ",
            why: "ಧೂಳು ಗಾಳಿಯಲ್ಲಿ ಹಾರುವುದನ್ನು ತಡೆಯಲು ಇದು ಸುಲಭ ಉಪಾಯ.",
            impact: "ಒಳಾಂಗಣ ಧೂಳು ಕಡಿಮೆ ಇರುತ್ತದೆ.",
            ...rMop,
          },
        ],
        sustainableAlternatives: [
          {
            action: "ಸಣ್ಣ ದೂರಕ್ಕೆ ನಡಿಗೆ, ಸೈಕಲ್ ಅಥವಾ ಮೆಟ್ರೋ ಬಳಸಿ",
            why: "ವಾಹನ ಹೊಗೆ ಕಡಿಮೆಯಾದರೆ ನಗರದ ಗಾಳಿ ಶುದ್ಧವಾಗಿರುತ್ತದೆ.",
            impact: "ದೈನಂದಿನ ಪ್ರಯಾಣ ಮಾಲಿನ್ಯ ತಗ್ಗುತ್ತದೆ.",
            ...rComm,
          },
          {
            action: "ಒಣ ಎಲೆ ಅಥವಾ ಕಸ ಸುಡುವ ಬದಲು ಕಾಂಪೋಸ್ಟ್ ಮಾಡಿ",
            why: "ಕಸ ಸುಡುವಿಕೆ ಸ್ಥಳೀಯ AQI ಅನ್ನು ತಕ್ಷಣ ಹದಗೆಡಿಸುತ್ತದೆ.",
            impact: "ನೆರೆಹೊರೆಯ ಹೊಗೆಯನ್ನು ತಡೆಯುತ್ತದೆ.",
            ...rPrev,
          },
        ],
        communityActions: [
          {
            action: "RWA ಗುಂಪಿನಲ್ಲಿ ಕಸ ಸುಡದಂತೆ ಜಾಗೃತಿ ಹಂಚಿಕೊಳ್ಳಿ",
            why: "ತಡೆಗಟ್ಟುವಿಕೆಯಿಂದ ಗಾಳಿಯ ಗುಣಮಟ್ಟ ಉತ್ತಮವಾಗಿರುತ್ತದೆ.",
            impact: "ಸ್ಥಳೀಯ ಶುದ್ಧ ಗಾಳಿಯನ್ನು ಕಾಪಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
            ...rPrev,
          },
          {
            action: "ನಿರ್ಮಾಣ ಧೂಳು ಮುಚ್ಚಿಡಲು ನೆರೆಯವರಿಗೆ ತಿಳಿಸಿ",
            why: "ತೆರೆದ ಧೂಳು ರಸ್ತೆಯ PM10 ಅನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.",
            impact: "ಸ್ಥಳೀಯ ಧೂಳನ್ನು ತಗ್ಗಿಸುತ್ತದೆ.",
            ...rPrev,
          },
        ],
        warningSigns: [
          "ವಿಶ್ರಾಂತಿಯಲ್ಲಿರುವಾಗಲೂ ಉಸಿರಾಟದ ತೊಂದರೆ ಅಥವಾ ಉಬ್ಬಸ",
          "ಎದೆ ಬಿಗಿತ ಅಥವಾ ನಿರಂತರ ಕೆಮ್ಮು",
          "ಲಕ್ಷಣಗಳು ಮುಂದುವರಿದರೆ ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ",
        ],
      };
    }

    return {
      riskSummary: `${city} ನಲ್ಲಿ ಇಂದು AQI ${aqi} (${aqiData.category}) ಆಗಿದೆ. ${hasVulnerable ? "ಮಕ್ಕಳು, ಹಿರಿಯರು ಮತ್ತು ಅಸ್ತಮಾ ಇರುವವರಿಗೆ ಇದು ಎಚ್ಚರಿಕೆಯ ಮಟ್ಟವಾಗಿದೆ" : "ಹೊರಾಂಗಣ ಚಟುವಟಿಕೆಗಳಲ್ಲಿ ಎಚ್ಚರಿಕೆ ಅಗತ್ಯವಿದೆ"}.`,
      dailyRoutine: [
        {
          action: "ಬೆಳಿಗ್ಗೆ 6–9 ಮತ್ತು ಸಂಜೆ 6–9 ಗಂಟೆಯ ತೀವ್ರ ಹೊರಾಂಗಣ ವ್ಯಾಯಾಮ ತಪ್ಪಿಸಿ",
          why: "ತಾಪಮಾನ ವಿಲೋಮತೆಯಿಂದ ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಸಂಜೆ PM2.5 ನೆಲದ ಹತ್ತಿರವೇ ಇರುತ್ತದೆ.",
          impact: "ಹೆಚ್ಚಿನ ಮಾಲಿನ್ಯದ ಸಮಯದಲ್ಲಿ ಹೊರಾಂಗಣ ಅಪಾಯ ತಪ್ಪುತ್ತದೆ.",
          ...rPeak,
        },
        {
          action: "ಹೊರಗೆ ಹೋಗುವಾಗ ಸರಿಯಾಗಿ ಹೊಂದಿಕೊಳ್ಳುವ N95 ಅಥವಾ FFP2 ಮಾಸ್ಕ್ ಧರಿಸಿ",
          why: "ಬಟ್ಟೆ ಅಥವಾ ಸರ್ಜಿಕಲ್ ಮಾಸ್ಕ್ PM2.5 ತಡೆಯುವುದಿಲ್ಲ; N95/FFP2 ಮಾತ್ರ ಸೂಕ್ಷ್ಮ ಕಣಗಳನ್ನು ತಡೆಯುತ್ತದೆ.",
          impact: "ಪ್ರಯಾಣದ ವೇಳೆ ಸೂಕ್ಷ್ಮ ಕಣಗಳ ಉಸಿರಾಟವನ್ನು ತಡೆಯುತ್ತದೆ.",
          ...rMask,
        },
        {
          action: "ಮಧ್ಯಾಹ್ನ 1–3 ಗಂಟೆಯ ನಡುವೆ 15–20 ನಿಮಿಷ ಮಾತ್ರ ಕಿಟಕಿ ತೆರೆಯಿರಿ",
          why: "ಮಧ್ಯಾಹ್ನ ಗಾಳಿ ಮೇಲಕ್ಕೆ ಏರುವುದರಿಂದ ಹೊರಗಿನ ಗಾಳಿ ಸ್ವಲ್ಪ ಶುದ್ಧವಾಗಿರುತ್ತದೆ.",
          impact: "ಒಳಾಂಗಣ ಗಾಳಿಯನ್ನು ಬದಲಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
          ...rVent,
        },
      ],
      indoorHacks: [
        {
          action:
            profile.budget === "low"
              ? "ಟೇಬಲ್ ಫ್ಯಾನ್ + MERV-13 ಫಿಲ್ಟರ್‌ನಿಂದ DIY Corsi-Rosenthal ಬಾಕ್ಸ್ ಮಾಡಿ"
              : "ಮಲಗುವ ಕೋಣೆಯಲ್ಲಿ HEPA ಏರ್ ಪ್ಯೂರಿಫೈಯರ್ ಬಳಸಿ",
          why: "ಮುಚ್ಚಿದ ಕೋಣೆಯಲ್ಲಿ ನಿರಂತರ ಫಿಲ್ಟರೇಶನ್ PM2.5 ಅನ್ನು ತಗ್ಗಿಸುತ್ತದೆ.",
          impact: "ಮಲಗುವ ಕೋಣೆಯ ಗಾಳಿಯನ್ನು ಶುದ್ಧವಾಗಿಡುತ್ತದೆ.",
          ...rPuri,
        },
        {
          action: "ಪೊರಕೆ ಬದಲು ಪ್ರತಿದಿನ ಒದ್ದೆ ಬಟ್ಟೆಯಿಂದ ನೆಲ ಒರೆಸಿ",
          why: "ಒಣ ಪೊರಕೆಯಿಂದ ನೆಲದ ಧೂಳು ಮತ್ತೆ ಗಾಳಿಯಲ್ಲಿ ಹಾರುತ್ತದೆ.",
          impact: "ಒಳಾಂಗಣ ಧೂಳನ್ನು ತಗ್ಗಿಸುತ್ತದೆ.",
          ...rMop,
        },
        {
          action: "ಬಾಗಿಲು ಮತ್ತು ಕಿಟಕಿಗಳ ಸಂದುಗಳಿಗೆ ಒದ್ದೆ ಟವೆಲ್ ಅಥವಾ ಸೀಲ್ ಇರಿಸಿ",
          why: "ಹೊರಗಿನ ಹೊಗೆ ಸಣ್ಣ ಸಂದುಗಳ ಮೂಲಕ ಒಳಗೆ ಬರುತ್ತದೆ.",
          impact: "ಹೊರಗಿನ ಹೊಗೆ ಒಳಬರುವುದನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ.",
          ...rSeal,
        },
      ],
      sustainableAlternatives: [
        {
          action:
            profile.fuel === "wood-biomass"
              ? "ಸೌದೆ ಬದಲು LPG ಅಥವಾ ಇಂಡಕ್ಷನ್ ಸ್ಟವ್ ಬಳಸಿ"
              : "ಅಡುಗೆ ಮಾಡುವಾಗ ಎಕ್ಸಾಸ್ಟ್ ಫ್ಯಾನ್ ಆನ್ ಮಾಡಿ",
          why: "ಅಡುಗೆ ಹೊಗೆ ಒಳಾಂಗಣ ಮಾಲಿನ್ಯವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.",
          impact: "ಅಡುಗೆಮನೆ ಹೊಗೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
          ...rCook,
        },
        {
          action: "ಸ್ವಂತ ವಾಹನದ ಬದಲು ಮೆಟ್ರೋ, ಬಸ್ ಅಥವಾ ಕಾರ್‌ಪೂಲ್ ಬಳಸಿ",
          why: "ವಾಹನಗಳ ಹೊಗೆಯು ನಗರದ PM2.5 ಅನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.",
          impact: "ಪ್ರಯಾಣ ಮಾಲಿನ್ಯ ತಗ್ಗುತ್ತದೆ.",
          ...rComm,
        },
      ],
      communityActions: [
        {
          action: "RWA ಗುಂಪಿನಲ್ಲಿ ಕಸ ಸುಡದಂತೆ ಮನವಿ ಮಾಡಿ",
          why: "ಹತ್ತಿರದಲ್ಲಿ ಕಸ ಸುಟ್ಟರೆ ಬಡಾವಣೆಯ AQI ಹದಗೆಡುತ್ತದೆ.",
          impact: "ಸ್ಥಳೀಯ ಹೊಗೆಯನ್ನು ತಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
          ...rPrev,
        },
        {
          action: "ಹಿರಿಯರು ಮತ್ತು ಅಸ್ತಮಾ ಇರುವ ನೆರೆಯವರಿಗೆ ಹೆಚ್ಚಿನ AQI ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಿ",
          why: "ಮುನ್ನೆಚ್ಚರಿಕೆ ಇದ್ದರೆ ಅವರು ಹೊರಗೆ ಹೋಗುವುದನ್ನು ತಪ್ಪಿಸಬಹುದು.",
          impact: "ದುರ್ಬಲ ನೆರೆಯವರಿಗೆ ಸಮಯಕ್ಕೆ ಮುನ್ನ ಸಹಾಯವಾಗುತ್ತದೆ.",
          ...rPrev,
        },
      ],
      warningSigns: [
        "ವಿಶ್ರಾಂತಿಯಲ್ಲಿರುವಾಗಲೂ ಉಸಿರಾಟದ ತೊಂದರೆ ಅಥವಾ ಉಬ್ಬಸ",
        "ಎದೆ ಬಿಗಿತ, ನೋವು ಅಥವಾ ನಿರಂತರ ಕೆಮ್ಮು",
        "ಇನ್ಹೇಲರ್ ಬಳಸಿದ ನಂತರವೂ ಸುಧಾರಣೆ ಇಲ್ಲದಿದ್ದರೆ ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ",
      ],
    };
  }

  // English: Good / Satisfactory (AQI <= 100)
  if (isGoodOrSatisfactory) {
    return {
      riskSummary: `${city} is at AQI ${aqi} (${aqiData.category}, ${aqiData.dominantPollutant}) today—air quality is clean and safe for normal outdoor activities. Keep windows open for fresh airflow and focus on low-emission habits that keep local air clean.`,
      dailyRoutine: [
        {
          action: "Enjoy outdoor walks, exercise, and children's play as usual",
          why: "At Good/Satisfactory AQI levels, outdoor activity is safe and healthy for most households.",
          impact: "Safe conditions for outdoor movement without needing respiratory masks.",
          ...rVent,
        },
        {
          action: "Open windows twice a day for natural cross-ventilation",
          why: "Fresh outdoor air flushes out indoor CO2, humidity, and cooking fumes.",
          impact: "Natural airflow keeps indoor air fresh without running purifiers.",
          ...rVent,
        },
      ],
      indoorHacks: [
        {
          action:
            profile.fuel === "wood-biomass"
              ? "Switch from wood/biomass to LPG or induction when possible"
              : "Run the kitchen exhaust fan or open a nearby window while cooking",
          why: "Even on clean-air days, indoor cooking smoke is a primary source of room particulates.",
          impact: "Prevents cooking fumes from lingering in living areas.",
          ...rCook,
        },
        {
          action: "Wet-mop floors regularly instead of dry sweeping",
          why: "Wet mopping captures settled dust rather than kicking it back into the air.",
          impact: "Keeps indoor dust levels low.",
          ...rMop,
        },
      ],
      sustainableAlternatives: [
        {
          action:
            profile.commute === "car" || profile.commute === "two-wheeler"
              ? "Use metro, bus, walking, or cycling for short neighbourhood trips"
              : "Keep combining errands or using shared transit",
          why: "Lower tailpipe emissions help keep your city's AQI in the Good/Satisfactory range.",
          impact: "Reduces local roadside emissions.",
          ...rComm,
        },
        {
          action: "Compost dry leaves and kitchen waste instead of burning",
          why: "Open burning quickly degrades air quality for surrounding blocks.",
          impact: "Prevents avoidable neighbourhood smoke.",
          ...rPrev,
        },
      ],
      communityActions: [
        {
          action: `Share a no-burning reminder in your ${city} RWA or housing group`,
          why: "Prevention on clean days helps avoid sudden local pollution spikes.",
          impact: "Supports cleaner shared neighbourhood air.",
          ...rPrev,
        },
        {
          action: "Encourage covering loose construction soil or sand nearby",
          why: "Uncovered piles increase coarse PM10 dust when wind picks up.",
          impact: "Reduces street-level dust.",
          ...rPrev,
        },
      ],
      warningSigns: [
        "Persistent cough, wheezing, or shortness of breath even on clean-air days",
        "Chest tightness or unusual fatigue during light activity",
        "If asthma symptoms flare, follow your doctor's action plan or seek care",
      ],
    };
  }

  // English: Moderate (101-200)
  if (isModerate) {
    return {
      riskSummary: `${city} is at AQI ${aqi} (${aqiData.category}, ${aqiData.dominantPollutant}). Most people can continue normal routines, while ${hasVulnerable ? "children, elderly members, and anyone with asthma" : "sensitive individuals"} should avoid heavy traffic roads during peak hours.`,
      dailyRoutine: [
        {
          action: "Keep outdoor exercise away from busy main roads during rush hour",
          why: "Roadside exhaust concentrates particulates right along traffic corridors.",
          impact: "Avoids peak roadside particle exposure.",
          ...rPeak,
        },
        {
          action:
            hasVulnerable
              ? "Carry a fitted N95/FFP2 mask for sensitive members in heavy traffic"
              : "Keep an N95/FFP2 mask handy if commuting through congested junctions",
          why: "Cloth and surgical masks do not block fine PM2.5; N95/FFP2 masks filter fine particles effectively.",
          impact: "Protects airways during high-traffic commutes.",
          ...rMask,
        },
        {
          action: "Ventilate rooms during midday (12–3 PM) when traffic is lighter",
          why: "Midday dispersion lowers ambient particle buildup.",
          impact: "Refreshes indoor air while limiting traffic fumes.",
          ...rVent,
        },
      ],
      indoorHacks: [
        {
          action: "Wet-mop floors and wipe dusty surfaces with a damp cloth",
          why: "Prevents settled outdoor dust from resuspending indoors.",
          impact: "Lowers indoor dust exposure.",
          ...rMop,
        },
        {
          action: "Run kitchen exhaust while cooking and avoid indoor incense or coils",
          why: "Indoor combustion adds unnecessary fine particles.",
          impact: "Keeps indoor air cleaner.",
          ...rCook,
        },
      ],
      sustainableAlternatives: [
        {
          action: "Shift 2–3 weekly trips to metro, bus, or carpooling",
          why: "Fewer private vehicle trips reduce local PM2.5 and NO2.",
          impact: "Lowers household commute emissions.",
          ...rComm,
        },
        {
          action: "Compost dry leaves instead of open burning",
          why: "Open fires create localized smoke plumes.",
          impact: "Prevents neighbourhood smoke.",
          ...rPrev,
        },
      ],
      communityActions: [
        {
          action: `Report open waste burning in ${city} to your local municipal helpline`,
          why: "Stopping small fires prevents AQI from climbing into the Poor band.",
          impact: "Helps curb local smoke sources.",
          ...rPrev,
        },
        {
          action: "Check in on elderly or asthmatic neighbours on hazy mornings",
          why: "Early awareness helps sensitive neighbours plan errands for midday.",
          impact: "Helps vulnerable neighbours reduce peak exposure.",
          ...rPrev,
        },
      ],
      warningSigns: [
        "Wheezing, chest tightness, or shortness of breath",
        "A cough that worsens at night or after commuting",
        "Rescue inhaler not giving usual relief — consult a doctor",
      ],
    };
  }

  // English: Poor / Very Poor / Severe (201+)
  return {
    riskSummary: `${city} is at AQI ${aqi} (${aqiData.category}, ${aqiData.dominantPollutant}), which poses high respiratory strain${hasVulnerable ? ", especially for your household's vulnerable members" : ""}. Avoid dawn/dusk outdoor exertion, use N95/FFP2 masks outdoors, and filter indoor air.`,
    dailyRoutine: [
      {
        action: "Avoid outdoor walks or exercise during dawn (6–9 AM) and dusk (6–9 PM)",
        why: "Cooler temperature inversions trap vehicle exhaust and PM2.5 near street level.",
        impact: "Avoids peak inversion particle inhalation.",
        ...rPeak,
      },
      {
        action:
          profile.commute === "wfh"
            ? "Keep windows shut during rush hours; wear an N95/FFP2 mask if stepping out"
            : `Wear a snug N95 or FFP2 mask during your ${profile.commute} commute`,
        why: "Cloth and surgical masks do not block PM2.5; only N95/FFP2 respirators filter fine particles.",
        impact: "Substantially reduces inhaled fine PM2.5 during outdoor travel.",
        ...rMask,
      },
      {
        action: "Ventilate briefly for 15–20 minutes only around 1–3 PM",
        why: "Midday warmth lifts the inversion layer so outdoor air is relatively less stagnant.",
        impact: "Refreshes indoor air while limiting smog entry.",
        ...rVent,
      },
    ],
    indoorHacks: [
      {
        action:
          profile.budget === "low"
            ? "Build a DIY Corsi-Rosenthal box (table/box fan + MERV-13 filter taped securely)"
            : "Run a true HEPA (H13) purifier in the main sleeping room",
        why: "Continuous indoor filtration captures fine PM2.5 that seeps in through gaps.",
        impact: "Lowers bedroom PM2.5 concentration overnight.",
        ...rPuri,
      },
      {
        action: "Wet-mop floors daily instead of dry sweeping",
        why: "Dry brooms kick settled toxic dust back into the breathing zone.",
        impact: "Prevents dust resuspension indoors.",
        ...rMop,
      },
      {
        action: "Seal window and door gaps with damp towels or foam weatherstripping",
        why: `In a ${profile.homeType}, unsealed frames let outdoor smog drift in overnight.`,
        impact: "Slows outdoor smog infiltration.",
        ...rSeal,
      },
    ],
    sustainableAlternatives: [
      {
        action:
          profile.fuel === "wood-biomass"
            ? "Transition from wood/biomass to LPG or an induction cooktop"
            : "Cook with lids on and run an exhaust fan",
        why: "Cooking smoke and biomass burning are major sources of indoor fine particulates.",
        impact: "Cuts indoor cooking smoke exposure.",
        ...rCook,
      },
      {
        action:
          profile.commute === "car" || profile.commute === "two-wheeler"
            ? "Shift trips to metro, bus, or carpooling where possible"
            : "Combine essential errands into a single midday trip",
        why: "Fewer tailpipe trips reduce local PM2.5 and NO2 emissions.",
        impact: "Reduces per-person commute emissions.",
        ...rComm,
      },
    ],
    communityActions: [
      {
        action: `Post a no-burning pledge in your ${city} RWA or neighbourhood group`,
        why: "A single night trash fire spikes PM2.5 for several blocks around it.",
        impact: "Helps prevent hyperlocal smoke spikes.",
        ...rPrev,
      },
      {
        action: "Check on elderly or asthmatic neighbours when AQI crosses 200",
        why: "Early alerts help vulnerable neighbours reschedule errands and stay indoors.",
        impact: "Helps vulnerable neighbours avoid high-risk outdoor trips.",
        ...rPrev,
      },
    ],
    warningSigns: [
      "Shortness of breath, wheezing, or noisy breathing even while resting",
      "Chest tightness, chest pain, or a persistent cough worsening at night",
      "Bluish lips or fingernails, unusual drowsiness, or dizziness",
      "Asthma rescue inhaler not providing normal relief — see a doctor immediately",
    ],
  };
}

export function generateFallbackWhatIf(
  profile: HouseholdProfile,
  aqiData: AqiData,
  result: WhatIfResult,
  lang: Language
): string {
  if (lang === "hi") {
    return `${profile.city} (AQI ${aqiData.aqi}) में इन बदलावों से आपके परिवार का सापेक्ष जोखिम सूचकांक ${result.baselineExposure} से घटकर ${result.projectedExposure} (~${result.exposureReductionPct}% कम) और साप्ताहिक उत्सर्जन लगभग ~${result.emissionsReductionPct}% कम हो सकता है।`;
  }
  if (lang === "kn") {
    return `${profile.city} (AQI ${aqiData.aqi}) ನಲ್ಲಿ ಈ ಬದಲಾವಣೆಗಳಿಂದ ನಿಮ್ಮ ಕುಟುಂಬದ ಅಪಾಯ ಸೂಚ್ಯಂಕ ${result.baselineExposure} ರಿಂದ ${result.projectedExposure} ಕ್ಕೆ (~${result.exposureReductionPct}% ಕಡಿಮೆ) ಇಳಿಯಬಹುದು.`;
  }
  return `In ${profile.city} at AQI ${aqiData.aqi}, combining these choices lowers your household's relative exposure index from ${result.baselineExposure} to ${result.projectedExposure} (~${result.exposureReductionPct}% lower) and cuts weekly household emissions by roughly ~${result.emissionsReductionPct}%.`;
}

export function generateFallbackChatReply(
  message: string,
  profile: HouseholdProfile,
  aqiData: AqiData,
  lang: Language,
  isOffTopic: boolean
): string {
  if (isOffTopic) {
    if (lang === "hi") {
      return "मैं केवल वायु गुणवत्ता, स्मॉग सुरक्षा और घरेलू स्वच्छ हवा से जुड़े सवालों में मदद कर सकता हूँ। कृपया प्रदूषण या स्वास्थ्य सुरक्षा से जुड़ा प्रश्न पूछें।";
    }
    if (lang === "kn") {
      return "ನಾನು ವಾಯು ಗುಣಮಟ್ಟ, ಹೊಗೆ ರಕ್ಷಣೆ ಮತ್ತು ಮನೆಯ ಶುದ್ಧ ಗಾಳಿಗೆ ಸಂಬಂಧಿಸಿದ ಪ್ರಶ್ನೆಗಳಿಗೆ ಮಾತ್ರ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ.";
    }
    return "I can only help with air quality, smog protection, and household clean-air questions. Please ask a question related to air quality and respiratory safety.";
  }

  const lower = message.toLowerCase();
  if (lower.includes("purifier") || lower.includes("8000") || lower.includes("diy")) {
    return `For a ${profile.budget} budget in ${profile.city} (AQI ${aqiData.aqi}), look for a true HEPA (H13) purifier sized for your bedroom, or build a DIY Corsi-Rosenthal box (a standard fan + MERV-13 filter) for roughly ₹1,500–2,500.`;
  }
  if (lower.includes("school") || lower.includes("child") || lower.includes("kid")) {
    if (aqiData.aqi <= 100) {
      return `At AQI ${aqiData.aqi} (${aqiData.category}) in ${profile.city}, air quality is safe for normal school attendance and outdoor play.`;
    }
    return `At AQI ${aqiData.aqi} (${aqiData.category}) in ${profile.city}, ${aqiData.aqi > 300 ? "keep young children indoors as much as possible and skip outdoor sports" : "children can attend school with a well-fitted N95/FFP2 mask during the commute and indoor recess"}. Consult a doctor if coughing or wheezing appears.`;
  }
  if (aqiData.aqi <= 100) {
    return `In ${profile.city} (AQI ${aqiData.aqi}, ${aqiData.category}), air quality is good today—you can enjoy normal outdoor activities and open windows for fresh air.`;
  }
  return `In ${profile.city} (AQI ${aqiData.aqi}, ${aqiData.category}), focus on wearing a fitted N95/FFP2 mask outdoors, avoiding dawn/dusk inversion hours, and wet-mopping indoors.`;
}
