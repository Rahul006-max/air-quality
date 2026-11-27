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
  const isSevere = aqiData.aqi > 300;
  const isModeratePlus = aqiData.aqi > 100;
  const hasVulnerable =
    profile.members.children || profile.members.elderly || profile.members.asthma;

  if (lang === "hi") {
    return {
      riskSummary: `${city} में आज AQI ${aqiData.aqi} (${aqiData.category}) है, जो ${hasVulnerable ? "बच्चों, बुजुर्गों और अस्थमा वाले सदस्यों के लिए विशेष रूप से जोखिम भरा है" : "बाहरी गतिविधियों के लिए सावधानी की मांग करता है"}। सर्दियों के तापमान व्युत्क्रमण (inversion) के कारण सुबह और शाम प्रदूषण ज़मीन के पास जमा रहता है।`,
      dailyRoutine: [
        {
          action: "सुबह 6–9 बजे और शाम 6–9 बजे बाहर व्यायाम या टहलना टालें",
          why: "तापमान व्युत्क्रमण के कारण सुबह और देर शाम PM2.5 का स्तर सबसे अधिक होता है।",
          impact: "लगभग ~40–55% कम प्रदूषित हवा सांस में जाने का अनुमान (अनुमानित)।",
          withoutExposure: isSevere ? 90 : 65,
          withExposure: isSevere ? 45 : 30,
        },
        {
          action: `${profile.commute === "wfh" ? "घर से काम करते समय खिड़कियां बंद रखें" : "यात्रा के दौरान अच्छी फिटिंग वाला N95/KN95 मास्क पहनें"}`,
          why: "सड़क पर वाहन का धुआं और धूल सूक्ष्म कणों के संपर्क को तेज़ी से बढ़ाते हैं।",
          impact: "लगभग ~85–90% तक सूक्ष्म PM2.5 कणों से बचाव (अनुमानित)।",
          withoutExposure: 85,
          withExposure: 20,
        },
        {
          action: "दोपहर 1–3 बजे के बीच केवल 15–20 मिनट के लिए क्रॉस-वेंटिलेशन करें",
          why: "दोपहर में धूप से हवा ऊपर उठती है और बाहर की हवा तुलनात्मक रूप से कम प्रदूषित होती है।",
          impact: "लगभग ~25–35% तक घर के अंदर की बासी हवा और CO2 कम होता है (अनुमानित)।",
          withoutExposure: 60,
          withExposure: 38,
        },
        {
          action: "गर्म पानी पिएं और बाहर से आने पर चेहरा व नाक धोएं",
          why: "श्वसन मार्ग को नम रखने से धूल और धुएं की जलन कम होती है।",
          impact: "लगभग ~15–25% तक गले और नाक की जलन में राहत (अनुमानित)।",
          withoutExposure: 55,
          withExposure: 40,
        },
      ],
      indoorHacks: [
        {
          action:
            profile.budget === "low"
              ? "टेबल फैन + MERV-13/HEPA फ़िल्टर से DIY Corsi-Rosenthal बॉक्स बनाएं"
              : "मुख्य बेडरूम में HEPA एयर प्यूरीफायर चलाएं या DIY बॉक्स का उपयोग करें",
          why: "बंद कमरे में हवा को लगातार फ़िल्टर करने से PM2.5 तेज़ी से घटता है।",
          impact: "लगभग ~50–70% तक कमरे के PM2.5 में कमी (अनुमानित)।",
          withoutExposure: 80,
          withExposure: 28,
        },
        {
          action: "झाड़ू की जगह रोज़ गीले कपड़े से पोंछा लगाएं",
          why: "सूखा झाड़ू जमीन पर जमी धूल को दोबारा हवा में उड़ा देता है।",
          impact: "लगभग ~30–40% तक घर के अंदर उड़ने वाली धूल में कमी (अनुमानित)।",
          withoutExposure: 65,
          withExposure: 40,
        },
        {
          action: "दरवाज़ों और खिड़कियों की दरारों पर गीला तौलिया या वेदर-स्ट्रिप लगाएं",
          why: "बाहरी धुआं दरारों से कमरे में प्रवेश करता है।",
          impact: "लगभग ~20–35% तक बाहरी धुएं का रिसाव कम होता है (अनुमानित)।",
          withoutExposure: 70,
          withExposure: 48,
        },
        {
          action: "अगरबत्ती, धूप या मच्छर कॉइल घर के अंदर न जलाएं",
          why: "बंद घर में धुआं PM2.5 को बहुत ऊंचे स्तर तक बढ़ा सकता है।",
          impact: "लगभग ~30–50% तक अतिरिक्त इनडोर धुएं से बचाव (अनुमानित)।",
          withoutExposure: 75,
          withExposure: 35,
        },
      ],
      sustainableAlternatives: [
        {
          action:
            profile.fuel === "wood-biomass"
              ? "लकड़ी/उपले की जगह LPG या इंडक्शन का उपयोग करें"
              : "खाना बनाते समय चिमनी/एग्जॉस्ट चलाएं और ढक्कन ढककर पकाएं",
          why: "बायोमास धुआं और तेल का धुआं घर की हवा को सबसे अधिक प्रदूषित करते हैं।",
          impact: "लगभग ~70–80% तक रसोई के धुएं में कमी (अनुमानित)।",
          withoutExposure: 85,
          withExposure: 22,
        },
        {
          action: "कम दूरी के लिए कार/बाइक की जगह मेट्रो, बस या कारपूल अपनाएं",
          why: "निजी वाहनों से स्थानीय स्तर पर PM2.5 और NO2 उत्सर्जन बढ़ता है।",
          impact: "लगभग ~30–45% तक प्रति व्यक्ति यात्रा उत्सर्जन में कमी (अनुमानित)।",
          withoutExposure: 70,
          withExposure: 40,
        },
        {
          action: "सर्दियों में सूखे पत्ते या कचरा जलाने के बजाय खाद बनाएं",
          why: "खुले में कचरा जलाने से जहरीला धुआं और डाइऑक्सिन निकलता है।",
          impact: "लगभग ~50–65% तक स्थानीय धुएं के झोंकों में कमी (अनुमानित)।",
          withoutExposure: 75,
          withExposure: 30,
        },
      ],
      communityActions: [
        {
          action: "अपनी RWA/मोहल्ला ग्रुप में खुले में कचरा जलाने पर रोक की अपील साझा करें",
          why: "आस-पास जलने वाला कचरा पूरे मोहल्ले के AQI को तुरंत बिगाड़ देता है।",
          impact: "लगभग ~20–35% तक स्थानीय स्मॉग स्पाइक्स कम होने की संभावना (अनुमानित)।",
          withoutExposure: 65,
          withExposure: 42,
        },
        {
          action: "निर्माण स्थलों पर धूल ढकने और पानी छिड़कने के लिए नगर निकाय को रिपोर्ट करें",
          why: "खुली मिट्टी और सीमेंट की धूल PM10 को बढ़ाती है।",
          impact: "लगभग ~20–30% तक सड़क किनारे की धूल में कमी (अनुमानित)।",
          withoutExposure: 60,
          withExposure: 42,
        },
        {
          action: "पड़ोस के बुजुर्गों और अस्थमा पीड़ितों को उच्च AQI अलर्ट भेजें",
          why: "समय पर चेतावनी मिलने से वे बाहर निकलना टाल सकते हैं।",
          impact: "लगभग ~25–40% तक संवेदनशील लोगों के जोखिम में कमी (अनुमानित)।",
          withoutExposure: 70,
          withExposure: 42,
        },
      ],
      warningSigns: [
        "आराम करते समय भी सांस फूलना या घरघराहट (wheezing) होना",
        "सीने में जकड़न, दर्द या लगातार तेज खांसी",
        "होंठ या नाखून नीले पड़ना या अत्यधिक चक्कर आना",
        "अस्थमा इन्हेलर लेने के बाद भी राहत न मिलना — तुरंत डॉक्टर से मिलें",
      ],
    };
  }

  if (lang === "kn") {
    return {
      riskSummary: `${city} ನಲ್ಲಿ ಇಂದು AQI ${aqiData.aqi} (${aqiData.category}) ಆಗಿದೆ. ${hasVulnerable ? "ಮಕ್ಕಳು, ಹಿರಿಯರು ಮತ್ತು ಅಸ್ತಮಾ ಇರುವವರಿಗೆ ಇದು ವಿಶೇಷವಾಗಿ ಎಚ್ಚರಿಕೆಯ ಮಟ್ಟವಾಗಿದೆ" : "ಹೊರಾಂಗಣ ಚಟುವಟಿಕೆಗಳಲ್ಲಿ ಎಚ್ಚರಿಕೆ ಅಗತ್ಯವಿದೆ"}. ಚಳಿಗಾಲದ ತಾಪಮಾನ ವಿಲೋಮತೆಯಿಂದ ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಹೊಗೆ ನೆಲದ ಹತ್ತಿರವೇ ಉಳಿಯುತ್ತದೆ.`,
      dailyRoutine: [
        {
          action: "ಬೆಳಿಗ್ಗೆ 6–9 ಮತ್ತು ಸಂಜೆ 6–9 ಗಂಟೆಯ ಹೊರಗಿನ ವ್ಯಾಯಾಮವನ್ನು ತಪ್ಪಿಸಿ",
          why: "ತಾಪಮಾನ ವಿಲೋಮತೆಯಿಂದ ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಸಂಜೆ PM2.5 ಮಟ್ಟ ಗರಿಷ್ಠವಾಗಿರುತ್ತದೆ.",
          impact: "ಸುಮಾರು ~40–55% ಕಡಿಮೆ ಕಲುಷಿತ ಗಾಳಿ ಉಸಿರಾಟ (ಅಂದಾಜು).",
          withoutExposure: isSevere ? 90 : 65,
          withExposure: isSevere ? 45 : 30,
        },
        {
          action: `${profile.commute === "wfh" ? "ಮನೆಯಿಂದ ಕೆಲಸ ಮಾಡುವಾಗ ಕಿಟಕಿಗಳನ್ನು ಮುಚ್ಚಿ" : "ಪ್ರಯಾಣದ ವೇಳೆ ಸರಿಯಾಗಿ ಹೊಂದಿಕೊಳ್ಳುವ N95/KN95 ಮಾಸ್ಕ್ ಧರಿಸಿ"}`,
          why: "ರಸ್ತೆಯ ವಾಹನ ಹೊಗೆ ಮತ್ತು ಧೂಳು ಶ್ವಾಸಕೋಶಕ್ಕೆ ನೇರವಾಗಿ ಸೇರುತ್ತದೆ.",
          impact: "ಸುಮಾರು ~85–90% ಸೂಕ್ಷ್ಮ PM2.5 ಕಣಗಳನ್ನು ತಡೆಯುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 85,
          withExposure: 20,
        },
        {
          action: "ಮಧ್ಯಾಹ್ನ 1–3 ಗಂಟೆಯ ನಡುವೆ 15–20 ನಿಮಿಷ ಮಾತ್ರ ಕಿಟಕಿ ತೆರೆಯಿರಿ",
          why: "ಮಧ್ಯಾಹ್ನ ಬಿಸಿಲಿನಿಂದ ಗಾಳಿ ಮೇಲಕ್ಕೆ ಏರುವುದರಿಂದ ಹೊರಗಿನ ಗಾಳಿ ಸ್ವಲ್ಪ ಶುದ್ಧವಾಗಿರುತ್ತದೆ.",
          impact: "ಸುಮಾರು ~25–35% ಒಳಾಂಗಣ ಹಳೆಯ ಗಾಳಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 60,
          withExposure: 38,
        },
        {
          action: "ಹೊರಗಿನಿಂದ ಬಂದ ತಕ್ಷಣ ಮುಖ ತೊಳೆದು ಬಿಸಿ ನೀರು ಕುಡಿಯಿರಿ",
          why: "ಗಂಟಲು ಮತ್ತು ಮೂಗಿನ ಕಿರಿಕಿರಿಯನ್ನು ತಗ್ಗಿಸಲು ಇದು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
          impact: "ಸುಮಾರು ~15–25% ಗಂಟಲು ಕಿರಿಕಿರಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 55,
          withExposure: 40,
        },
      ],
      indoorHacks: [
        {
          action:
            profile.budget === "low"
              ? "ಟೇಬಲ್ ಫ್ಯಾನ್ + MERV-13 ಫಿಲ್ಟರ್‌ನಿಂದ DIY Corsi-Rosenthal ಬಾಕ್ಸ್ ಮಾಡಿ"
              : "ಮಲಗುವ ಕೋಣೆಯಲ್ಲಿ HEPA ಏರ್ ಪ್ಯೂರಿಫೈಯರ್ ಅಥವಾ DIY ಬಾಕ್ಸ್ ಬಳಸಿ",
          why: "ಮುಚ್ಚಿದ ಕೋಣೆಯಲ್ಲಿ ಗಾಳಿಯನ್ನು ಫಿಲ್ಟರ್ ಮಾಡುವುದರಿಂದ PM2.5 ವೇಗವಾಗಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
          impact: "ಸುಮಾರು ~50–70% ಕೋಣೆಯ PM2.5 ಕಡಿಮೆಯಾಗುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 80,
          withExposure: 28,
        },
        {
          action: "ಪೊರಕೆ ಬದಲು ಪ್ರತಿದಿನ ಒದ್ದೆ ಬಟ್ಟೆಯಿಂದ ನೆಲ ಒರೆಸಿ",
          why: "ಒಣ ಪೊರಕೆಯಿಂದ ನೆಲದ ಧೂಳು ಮತ್ತೆ ಗಾಳಿಯಲ್ಲಿ ಹಾರುತ್ತದೆ.",
          impact: "ಸುಮಾರು ~30–40% ಒಳಾಂಗಣ ಧೂಳು ಕಡಿಮೆಯಾಗುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 65,
          withExposure: 40,
        },
        {
          action: "ಬಾಗಿಲು ಮತ್ತು ಕಿಟಕಿಗಳ ಸಂದುಗಳಿಗೆ ಒದ್ದೆ ಟವೆಲ್ ಅಥವಾ ಸೀಲ್ ಇರಿಸಿ",
          why: "ಹೊರಗಿನ ಹೊಗೆ ಸಣ್ಣ ಸಂದುಗಳ ಮೂಲಕ ಒಳಗೆ ಬರುತ್ತದೆ.",
          impact: "ಸುಮಾರು ~20–35% ಹೊಗೆ ಒಳಬರುವುದನ್ನು ತಡೆಯುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 70,
          withExposure: 48,
        },
        {
          action: "ಮನೆಯೊಳಗೆ ಅಗರಬತ್ತಿ ಅಥವಾ ಸೊಳ್ಳೆ ಕಾಯಿಲ್ ಹಚ್ಚುವುದನ್ನು ನಿಲ್ಲಿಸಿ",
          why: "ಮುಚ್ಚಿದ ಕೋಣೆಯಲ್ಲಿ ಹೊಗೆ PM2.5 ಮಟ್ಟವನ್ನು ತೀವ್ರವಾಗಿ ಹೆಚ್ಚಿಸುತ್ತದೆ.",
          impact: "ಸುಮಾರು ~30–50% ಹೆಚ್ಚುವರಿ ಒಳಾಂಗಣ ಹೊಗೆ ತಪ್ಪುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 75,
          withExposure: 35,
        },
      ],
      sustainableAlternatives: [
        {
          action:
            profile.fuel === "wood-biomass"
              ? "ಸೌದೆ ಬದಲು LPG ಅಥವಾ ಇಂಡಕ್ಷನ್ ಸ್ಟವ್ ಬಳಸಿ"
              : "ಅಡುಗೆ ಮಾಡುವಾಗ ಎಕ್ಸಾಸ್ಟ್ ಫ್ಯಾನ್ ಆನ್ ಮಾಡಿ ಮತ್ತು ಪಾತ್ರೆ ಮುಚ್ಚಿ ಬೇಯಿಸಿ",
          why: "ಅಡುಗೆ ಹೊಗೆ ಮನೆಯೊಳಗಿನ ವಾಯು ಮಾಲಿನ್ಯಕ್ಕೆ ದೊಡ್ಡ ಕಾರಣವಾಗಿದೆ.",
          impact: "ಸುಮಾರು ~70–80% ಅಡುಗೆಮನೆ ಹೊಗೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 85,
          withExposure: 22,
        },
        {
          action: "ಸ್ವಂತ ವಾಹನದ ಬದಲು ಮೆಟ್ರೋ, ಬಸ್ ಅಥವಾ ಕಾರ್‌ಪೂಲ್ ಬಳಸಿ",
          why: "ವಾಹನಗಳ ಹೊಗೆಯು ನಗರದ PM2.5 ಮತ್ತು NO2 ಅನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.",
          impact: "ಸುಮಾರು ~30–45% ಪ್ರಯಾಣ ಮಾಲಿನ್ಯ ಕಡಿಮೆಯಾಗುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 70,
          withExposure: 40,
        },
        {
          action: "ಒಣ ಎಲೆ ಅಥವಾ ಕಸವನ್ನು ಸುಡುವ ಬದಲು ಕಾಂಪೋಸ್ಟ್ ಮಾಡಿ",
          why: "ತೆರೆದ ಕಸ ಸುಡುವಿಕೆ ವಿಷಕಾರಿ ಹೊಗೆಯನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ.",
          impact: "ಸುಮಾರು ~50–65% ಸ್ಥಳೀಯ ಹೊಗೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 75,
          withExposure: 30,
        },
      ],
      communityActions: [
        {
          action: "ನಿಮ್ಮ RWA/ನೆರೆಹೊರೆಯ ಗುಂಪಿನಲ್ಲಿ ಕಸ ಸುಡದಂತೆ ಮನವಿ ಮಾಡಿ",
          why: "ಹತ್ತಿರದಲ್ಲಿ ಕಸ ಸುಟ್ಟರೆ ಇಡೀ ಬಡಾವಣೆಯ AQI ಹದಗೆಡುತ್ತದೆ.",
          impact: "ಸುಮಾರು ~20–35% ಸ್ಥಳೀಯ ಹೊಗೆ ಏರಿಕೆ ತಪ್ಪುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 65,
          withExposure: 42,
        },
        {
          action: "ನಿರ್ಮಾಣ ಸ್ಥಳಗಳಲ್ಲಿ ಧೂಳು ನಿಯಂತ್ರಣಕ್ಕೆ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗೆ ದೂರು ನೀಡಿ",
          why: "ತೆರೆದ ಮಣ್ಣು ಮತ್ತು ಸಿಮೆಂಟ್ ಧೂಳು PM10 ಅನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.",
          impact: "ಸುಮಾರು ~20–30% ರಸ್ತೆ ಧೂಳು ಕಡಿಮೆಯಾಗುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 60,
          withExposure: 42,
        },
        {
          action: "ಹಿರಿಯರು ಮತ್ತು ಅಸ್ತಮಾ ಇರುವ ನೆರೆಯವರಿಗೆ ಹೆಚ್ಚಿನ AQI ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಿ",
          why: "ಸಮಯಕ್ಕೆ ಮುನ್ನ ಎಚ್ಚರಿಕೆ ಸಿಕ್ಕರೆ ಅವರು ಹೊರಗೆ ಹೋಗುವುದನ್ನು ತಪ್ಪಿಸಬಹುದು.",
          impact: "ಸುಮಾರು ~25–40% ದುರ್ಬಲರ ಅಪಾಯ ಕಡಿಮೆಯಾಗುತ್ತದೆ (ಅಂದಾಜು).",
          withoutExposure: 70,
          withExposure: 42,
        },
      ],
      warningSigns: [
        "ವಿಶ್ರಾಂತಿಯಲ್ಲಿರುವಾಗಲೂ ಉಸಿರಾಟದ ತೊಂದರೆ ಅಥವಾ ಉಬ್ಬಸ",
        "ಎದೆ ಬಿಗಿತ, ನೋವು ಅಥವಾ ನಿರಂತರ ತೀವ್ರ ಕೆಮ್ಮು",
        "ತುಟಿ ಅಥವಾ ಉಗುರು ನೀಲಿ ಬಣ್ಣಕ್ಕೆ ತಿರುಗುವುದು ಅಥವಾ ತಲೆಸುತ್ತು",
        "ಇನ್ಹೇಲರ್ ಬಳಸಿದ ನಂತರವೂ ಸುಧಾರಣೆ ಇಲ್ಲದಿದ್ದರೆ ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ",
      ],
    };
  }

  // Default English deterministic plan
  return {
    riskSummary: `${city} is currently at AQI ${aqiData.aqi} (${aqiData.category}, ${aqiData.dominantPollutant}), which poses ${isModeratePlus ? "significant respiratory strain" : "mild to moderate irritation"}${hasVulnerable ? ", especially for your household's vulnerable members" : ""}. ${isSevere ? "Avoid outdoor exertion and seal indoor spaces tightly during morning and evening temperature inversions." : "Time outdoor trips carefully and keep indoor air clean."}`,
    dailyRoutine: [
      {
        action:
          "Avoid outdoor walks or exercise during dawn (6–9 AM) and dusk (6–9 PM)",
        why: "Cooler temperature inversions trap vehicle exhaust and PM2.5 close to street level.",
        impact: "Approx. ~40–55% lower peak particle inhalation (approximate estimate).",
        withoutExposure: isSevere ? 90 : 65,
        withExposure: isSevere ? 42 : 28,
      },
      {
        action:
          profile.commute === "wfh"
            ? "Keep windows shut during peak rush hours while working from home"
            : `Wear a snug N95/KN95 mask during your ${profile.commute} commute`,
        why: `Traffic corridors concentrate fine ${aqiData.dominantPollutant} particles right at breathing height.`,
        impact: "Approx. ~85–90% reduction in inhaled fine particles (approximate estimate).",
        withoutExposure: 85,
        withExposure: 18,
      },
      {
        action: "Ventilate briefly for 15–20 minutes only around 1–3 PM",
        why: "Midday warmth lifts the inversion layer so outdoor air is relatively cleaner.",
        impact: "Approx. ~25–35% reduction in stale indoor CO2 without spiking PM2.5 (approximate estimate).",
        withoutExposure: 60,
        withExposure: 38,
      },
      {
        action:
          profile.members.children || profile.members.elderly
            ? "Keep children and elderly indoors during peak haze; rinse face/nose after returning home"
            : "Rinse face, eyes, and nasal passages with plain water after commuting",
        why: "Clearing settled particulates reduces airway and eye irritation.",
        impact: "Approx. ~15–25% reduction in throat and nasal irritation (approximate estimate).",
        withoutExposure: 55,
        withExposure: 40,
      },
    ],
    indoorHacks: [
      {
        action:
          profile.budget === "low"
            ? "Build a DIY Corsi-Rosenthal box (box/table fan + MERV-13 filter taped securely)"
            : "Run a HEPA purifier in the main sleeping room (or a DIY Corsi-Rosenthal box)",
        why: "Continuous indoor filtration captures fine PM2.5 that seeps in through gaps.",
        impact: "Approx. ~50–70% drop in bedroom PM2.5 within an hour (approximate estimate).",
        withoutExposure: 80,
        withExposure: 26,
      },
      {
        action: "Wet-mop floors daily instead of dry sweeping",
        why: "Dry brooms kick settled toxic dust back into the breathing zone.",
        impact: "Approx. ~30–40% lower resuspended indoor dust (approximate estimate).",
        withoutExposure: 65,
        withExposure: 38,
      },
      {
        action: "Seal window and door gaps with damp towels or foam weatherstripping",
        why: `In a ${profile.homeType}, unsealed frames let outdoor smog drift in overnight.`,
        impact: "Approx. ~20–35% less outdoor smog infiltration (approximate estimate).",
        withoutExposure: 72,
        withExposure: 46,
      },
      {
        action: "Pause indoor incense (agarbatti), candles, and mosquito coils",
        why: "Combustion indoors can push room PM2.5 higher than busy street levels.",
        impact: "Approx. ~30–50% reduction in indoor combustion spikes (approximate estimate).",
        withoutExposure: 75,
        withExposure: 35,
      },
    ],
    sustainableAlternatives: [
      {
        action:
          profile.fuel === "wood-biomass"
            ? "Transition from wood/biomass to LPG or an induction cooktop"
            : "Cook with lids on and run an exhaust fan (or crack a nearby kitchen window briefly)",
        why: "Cooking smoke and biomass burning are major sources of indoor fine particulates.",
        impact: "Approx. ~70–80% lower indoor cooking smoke exposure (approximate estimate).",
        withoutExposure: 85,
        withExposure: 22,
      },
      {
        action:
          profile.commute === "car" || profile.commute === "two-wheeler"
            ? "Shift 2–3 trips a week to metro, bus, or carpooling"
            : "Keep tires properly inflated and combine errands into one trip",
        why: "Fewer tailpipe trips directly cut local PM2.5 and NO2 emissions.",
        impact: "Approx. ~30–45% lower per-person commute emissions (approximate estimate).",
        withoutExposure: 70,
        withExposure: 40,
      },
      {
        action: "Compost dry leaves and kitchen waste instead of open burning",
        why: "Open waste burning releases dense smoke and toxic fumes into nearby homes.",
        impact: "Approx. ~50–65% fewer neighbourhood smoke spikes (approximate estimate).",
        withoutExposure: 75,
        withExposure: 30,
      },
    ],
    communityActions: [
      {
        action: `Post a no-burning pledge in your ${city} RWA or neighbourhood WhatsApp group`,
        why: "A single night trash fire can spike PM2.5 for several blocks around it.",
        impact: "Approx. ~20–35% fewer hyperlocal smoke episodes (approximate estimate).",
        withoutExposure: 65,
        withExposure: 42,
      },
      {
        action: "Report uncovered construction dust or open burning to your municipal helpline",
        why: "Water sprinkling and green-netting dust piles curb coarse PM10.",
        impact: "Approx. ~20–30% lower street-level dust resuspension (approximate estimate).",
        withoutExposure: 60,
        withExposure: 42,
      },
      {
        action: "Check on elderly or asthmatic neighbours when AQI crosses 200",
        why: "Early alerts help vulnerable neighbours reschedule errands and stay indoors.",
        impact: "Approx. ~25–40% lower high-risk exposure for vulnerable neighbours (approximate estimate).",
        withoutExposure: 70,
        withExposure: 42,
      },
    ],
    warningSigns: [
      "Shortness of breath, wheezing, or noisy breathing even while resting",
      "Chest tightness, chest pain, or a persistent cough that worsens at night",
      "Bluish lips or fingernails, unusual drowsiness, or dizziness",
      "Asthma rescue inhaler not providing normal relief — seek urgent medical care",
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
    return `${profile.city} (AQI ${aqiData.aqi}) में इन बदलावों से आपके परिवार का अनुमानित दैनिक जोखिम ${result.baselineExposure}/100 से घटकर ${result.projectedExposure}/100 (~${result.exposureReductionPct}% कम संपर्क) और घरेलू उत्सर्जन लगभग ~${result.emissionsReductionPct}% कम हो सकता है।`;
  }
  if (lang === "kn") {
    return `${profile.city} (AQI ${aqiData.aqi}) ನಲ್ಲಿ ಈ ಬದಲಾವಣೆಗಳಿಂದ ನಿಮ್ಮ ಕುಟುಂಬದ ಅಂದಾಜು ದೈನಂದಿನ ಅಪಾಯ ${result.baselineExposure}/100 ರಿಂದ ${result.projectedExposure}/100 ಕ್ಕೆ (~${result.exposureReductionPct}% ಕಡಿಮೆ) ಇಳಿಯಬಹುದು.`;
  }
  return `In ${profile.city} at AQI ${aqiData.aqi}, combining these choices could lower your household's approximate exposure score from ${result.baselineExposure}/100 to ${result.projectedExposure}/100 (~${result.exposureReductionPct}% reduction) while cutting household emissions by roughly ~${result.emissionsReductionPct}% (approximate estimate).`;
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
    return "I can only help with air quality, smog protection, and household clean-air questions. Ask me about masks, indoor air hacks, school/commute safety, or purifiers.";
  }

  const lower = message.toLowerCase();
  if (lower.includes("purifier") || lower.includes("8000") || lower.includes("diy")) {
    return `For a ${profile.budget} budget in ${profile.city} (AQI ${aqiData.aqi}), look for a true HEPA (H13) purifier with a CADR matching your bedroom size, or build a DIY Corsi-Rosenthal box (a standard fan + MERV-13 filter) for roughly ~₹1,500–2,500 — it can cut room PM2.5 by ~50–70% (approximate estimate).`;
  }
  if (lower.includes("school") || lower.includes("child") || lower.includes("kid")) {
    return `At AQI ${aqiData.aqi} (${aqiData.category}) in ${profile.city}, ${aqiData.aqi > 300 ? "keep young children indoors as much as possible and skip outdoor sports/assembly" : "children can attend school with a well-fitted N95/KF94 mask during the commute and indoor-only recess"}. Watch for coughing or wheezing and consult a doctor if symptoms appear.`;
  }
  return `In ${profile.city} (AQI ${aqiData.aqi}, ${aqiData.category}), focus on wearing an N95 mask outdoors, avoiding dawn/dusk inversion hours, and wet-mopping + sealing window gaps indoors. (Offline fallback response — add a valid GEMINI_API_KEY for live AI answers.)`;
}
