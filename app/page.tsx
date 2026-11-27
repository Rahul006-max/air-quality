"use client";

import { Moon, Sun, Wind } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { AirPlanView } from "@/components/AirPlanView";
import { AqiCard } from "@/components/AqiCard";
import { FollowUpChat } from "@/components/FollowUpChat";
import { ProfileForm } from "@/components/ProfileForm";
import { ShareExport } from "@/components/ShareExport";
import { WhatIfSimulator } from "@/components/WhatIfSimulator";
import { getIndianAqiCategory } from "@/lib/aqi";
import { UI_COPY } from "@/lib/i18n";
import type {
  AirPlan,
  AqiData,
  HouseholdProfile,
  Language,
  PlanApiResponse,
} from "@/lib/types";

const STORAGE_KEY = "smogshield_profile_v1";

const DEFAULT_PROFILE: HouseholdProfile = {
  city: "Delhi",
  locality: "",
  homeType: "apartment",
  commute: "bus-metro",
  fuel: "lpg",
  budget: "low",
  members: {
    children: true,
    elderly: true,
    asthma: false,
    pets: false,
  },
  note: "",
};

const DEFAULT_AQI: AqiData = {
  aqi: 380,
  category: "Very Poor",
  dominantPollutant: "PM2.5",
  stationName: "Delhi (manual estimate)",
  timestamp: new Date().toISOString(),
  source: "manual",
  city: "Delhi",
};

function getAccentTokens(aqi: number, isDark: boolean) {
  let accent = "#d23a3a";
  let soft = "#fbd5d5";

  if (aqi <= 50) {
    accent = "#1f8a5b";
    soft = "#d9f3e6";
  } else if (aqi <= 100) {
    accent = "#6fae2f";
    soft = "#e6f3cf";
  } else if (aqi <= 200) {
    accent = "#e0a100";
    soft = "#fdf3d2";
  } else if (aqi <= 300) {
    accent = "#e8702a";
    soft = "#fde2d0";
  } else if (aqi <= 400) {
    accent = "#d23a3a";
    soft = "#fbd5d5";
  } else {
    accent = "#8c2a7a";
    soft = "#f1d3ea";
  }

  return { accent, soft: isDark ? "#2b2a14" : soft };
}

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [profile, setProfile] = useState<HouseholdProfile>(DEFAULT_PROFILE);
  const [aqiData, setAqiData] = useState<AqiData>(DEFAULT_AQI);
  const [aqiNotice, setAqiNotice] = useState<string | undefined>(undefined);
  const [loadingAqi, setLoadingAqi] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | undefined>(undefined);
  const skipNextCityFetchRef = useRef(false);

  const [plan, setPlan] = useState<AirPlan | null>(null);
  const [planMode, setPlanMode] = useState<"gemini" | "offline" | null>(null);
  const [planNotice, setPlanNotice] = useState<string | undefined>(undefined);
  const [loadingPlan, setLoadingPlan] = useState(false);

  const t = UI_COPY[language];
  const isDark = theme === "dark";

  // Apply explicit data-theme attribute (defaults to light)
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Sync dynamic --accent and --accent-soft CSS variables with current AQI
  useEffect(() => {
    const { accent, soft } = getAccentTokens(aqiData.aqi, isDark);
    document.documentElement.style.setProperty("--accent", accent);
    document.documentElement.style.setProperty("--accent-soft", soft);
  }, [aqiData.aqi, isDark]);

  // Hydrate saved profile from localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as HouseholdProfile;
          if (parsed?.city) setProfile(parsed);
        }
      } catch {
        // Ignore storage errors
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const updateProfile = (next: HouseholdProfile) => {
    setProfile(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const fetchAqi = useCallback(
    async (opts?: { city?: string; lat?: number; lon?: number }) => {
      setLoadingAqi(true);
      try {
        const params = new URLSearchParams();
        if (opts?.lat !== undefined && opts?.lon !== undefined) {
          params.set("lat", String(opts.lat));
          params.set("lon", String(opts.lon));
        } else {
          params.set("city", opts?.city || profile.city);
        }
        const res = await fetch(`/api/aqi?${params.toString()}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const json = await res.json();
          if (json?.data) {
            setAqiData((prev) => {
              const sameCity =
                prev.city.toLowerCase() === json.data.city.toLowerCase();
              if (
                json.data.source === "manual" &&
                prev.source === "manual" &&
                sameCity &&
                opts?.lat === undefined
              ) {
                return { ...prev, timestamp: new Date().toISOString() };
              }
              return json.data;
            });
            setAqiNotice(json.notice);
            if (opts?.lat !== undefined && json.data.city) {
              skipNextCityFetchRef.current = true;
              updateProfile({
                ...profile,
                city: json.data.city,
                locality: json.locality || profile.locality,
              });
            }
          }
        }
      } catch {
        setAqiNotice("Could not reach AQI service; using manual value.");
      } finally {
        setLoadingAqi(false);
      }
    },
    [profile]
  );

  // Automatically fetch AQI when the user enters or changes the city (debounced)
  useEffect(() => {
    const trimmed = profile.city.trim();
    if (trimmed.length < 2) return;
    if (skipNextCityFetchRef.current) {
      skipNextCityFetchRef.current = false;
      return;
    }

    const timer = setTimeout(() => {
      fetchAqi({ city: trimmed });
    }, 600);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile.city]);

  const handleUseLocation = () => {
    setLocationError(undefined);
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported in this browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        fetchAqi({ lat: pos.coords.latitude, lon: pos.coords.longitude });
      },
      (err) => {
        setLocating(false);
        setLocationError(
          err.code === err.PERMISSION_DENIED
            ? "Location permission denied. Allow location access in your browser or enter your city manually."
            : "Could not detect your location. Please enter your city manually."
        );
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleManualAqiChange = (nextAqi: number) => {
    setAqiData((prev) => ({
      ...prev,
      aqi: nextAqi,
      category: getIndianAqiCategory(nextAqi),
      source: "manual",
      timestamp: new Date().toISOString(),
    }));
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const generatePlan = async (
    targetLang: Language = language,
    scrollToPlan = false
  ) => {
    setLoadingPlan(true);
    if (scrollToPlan) {
      setTimeout(() => scrollToElement("air-plan-section"), 50);
    }
    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile,
          aqiData,
          language: targetLang,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as PlanApiResponse;
        setPlan(data.plan);
        setPlanMode(data.mode);
        setPlanNotice(data.notice);
        if (scrollToPlan) {
          setTimeout(() => scrollToElement("air-plan-section"), 80);
        }
      }
    } catch {
      setPlanNotice("Network error while generating plan.");
    } finally {
      setLoadingPlan(false);
    }
  };

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    if (plan) {
      generatePlan(nextLang);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="no-print border-b border-[var(--line)] bg-[var(--surface)]">
        <div className="max-w-[1120px] mx-auto px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-[38px] w-[38px] rounded-[12px] bg-[var(--ink)] text-white flex items-center justify-center shrink-0">
              <Wind className="w-5 h-5 text-[var(--surface)]" aria-hidden="true" />
            </div>
            <div>
              <span className="font-heading font-bold text-lg text-[var(--ink)] block leading-tight">
                SmogShield
              </span>
              <p className="text-xs text-[var(--muted)] hidden sm:block">
                {t.tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex rounded-full border border-[var(--line)] bg-[var(--bg)] p-1 text-xs font-semibold"
            >
              {(
                [
                  ["en", "EN"],
                  ["hi", "हिन्दी"],
                  ["kn", "ಕನ್ನಡ"],
                ] as const
              ).map(([code, label]) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={language === code}
                  onClick={() => handleLanguageChange(code)}
                  className={`rounded-full px-3 py-1 cursor-pointer ${
                    language === code
                      ? "bg-[var(--ink)] text-[var(--surface)]"
                      : "text-[var(--muted)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-[1120px] w-full mx-auto px-5 py-8 space-y-8">
        {/* Hero: 2 columns, stacks under 820px */}
        <section className="grid grid-cols-1 min-[820px]:grid-cols-12 gap-8 items-center">
          <div className="no-print min-[820px]:col-span-7 space-y-5">
            <h1 className="text-[var(--ink)]">{t.heroTitle}</h1>
            <p className="text-base sm:text-lg text-[var(--muted)] max-w-[46ch]">
              {t.heroSubtitle}
            </p>
            <div>
              <button
                type="button"
                onClick={() => {
                  scrollToElement("household-form");
                  const cityInput = document.getElementById("city-input");
                  if (cityInput instanceof HTMLInputElement) {
                    cityInput.focus({ preventScroll: true });
                  }
                }}
                className="rounded-[14px] bg-[var(--ink)] text-[var(--surface)] font-semibold px-6 py-3.5 text-sm cursor-pointer"
              >
                {t.ctaButton}
              </button>
            </div>
          </div>

          <div className="min-[820px]:col-span-5">
            <AqiCard
              aqiData={aqiData}
              language={language}
              loading={loadingAqi}
              notice={aqiNotice}
              onRefresh={() => fetchAqi({ city: profile.city })}
              onManualChange={handleManualAqiChange}
            />
          </div>
        </section>

        {/* Below the Hero: sticky left column + wider main column */}
        <section className="grid grid-cols-1 min-[820px]:grid-cols-12 gap-6 items-start">
          <div className="no-print min-[820px]:col-span-5 min-[820px]:sticky min-[820px]:top-5">
            <ProfileForm
              profile={profile}
              language={language}
              locating={locating}
              locationError={locationError}
              loadingPlan={loadingPlan}
              onChange={updateProfile}
              onUseLocation={handleUseLocation}
              onSubmit={() => generatePlan(language, true)}
            />
          </div>

          <div className="min-[820px]:col-span-7 space-y-6">
            <WhatIfSimulator
              profile={profile}
              aqiData={aqiData}
              language={language}
            >
              {plan && (
                <ShareExport
                  plan={plan}
                  profile={profile}
                  aqiData={aqiData}
                  language={language}
                />
              )}
              <AirPlanView
                plan={plan}
                mode={planMode}
                notice={planNotice}
                loading={loadingPlan}
                language={language}
              />
            </WhatIfSimulator>

            <FollowUpChat
              profile={profile}
              aqiData={aqiData}
              plan={plan}
              language={language}
            />
          </div>
        </section>
      </main>

      {/* Disclaimer Footer */}
      <footer className="border-t border-[var(--line)] bg-[var(--surface)] py-5 px-5">
        <p className="max-w-[1120px] mx-auto text-xs text-[var(--muted)] text-center">
          {t.disclaimer}
        </p>
      </footer>
    </div>
  );
}
