"use client";

import { Moon, ShieldCheck, Sun } from "lucide-react";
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

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("en");
  const [dark, setDark] = useState(true);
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

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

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
              // If user manually adjusted AQI and live WAQI wasn't found for the same city, keep their manual AQI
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

  const generatePlan = async (targetLang: Language = language) => {
    setLoadingPlan(true);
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
      {/* Top Navbar */}
      <header className="no-print sticky top-0 z-20 border-b-2 border-zinc-950 dark:border-[#39ff14] bg-white dark:bg-[#0e091b]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 border-2 border-zinc-950 dark:border-[#39ff14] bg-purple-700 text-[#39ff14] flex items-center justify-center shadow-[3px_3px_0px_#09090b] dark:shadow-[3px_3px_0px_#39ff14]">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className="font-black text-lg tracking-wider uppercase font-mono text-zinc-950 dark:text-[#39ff14]">
                SMOGSHIELD
              </span>
              <p className="text-[11px] font-mono uppercase text-purple-800 dark:text-purple-300 hidden sm:block">
                {t.tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex border-2 border-zinc-950 dark:border-purple-500 bg-zinc-100 dark:bg-zinc-900 p-0.5 text-xs font-black font-mono"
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
                  onClick={() => handleLanguageChange(code)}
                  className={`px-2.5 py-1 transition-colors cursor-pointer ${
                    language === code
                      ? "bg-[#39ff14] text-zinc-950"
                      : "text-zinc-700 dark:text-purple-200 hover:text-zinc-950 dark:hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              className="brutal-btn bg-purple-700 text-[#39ff14] p-2 cursor-pointer"
            >
              {dark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="no-print border-b-2 border-zinc-950 dark:border-purple-500 bg-purple-700 dark:bg-[#170c2e] text-white">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="max-w-2xl">
            <span className="inline-block bg-[#39ff14] text-zinc-950 border-2 border-zinc-950 px-2.5 py-0.5 text-[11px] font-black uppercase font-mono mb-2 shadow-[2px_2px_0px_#09090b]">
              CYBER_AIR_DEFENSE // V1
            </span>
            <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
              {t.heroTitle}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-purple-100 dark:text-purple-200">
              {t.heroSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => generatePlan(language)}
            disabled={loadingPlan}
            className="brutal-btn shrink-0 bg-[#39ff14] text-zinc-950 font-black uppercase tracking-wider font-mono px-6 py-3.5 text-sm cursor-pointer disabled:opacity-60"
          >
            {loadingPlan ? "GENERATING..." : t.ctaButton}
          </button>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-6 no-print">
          <AqiCard
            aqiData={aqiData}
            language={language}
            loading={loadingAqi}
            notice={aqiNotice}
            onRefresh={() => fetchAqi({ city: profile.city })}
            onManualChange={handleManualAqiChange}
          />
          <ProfileForm
            profile={profile}
            language={language}
            locating={locating}
            locationError={locationError}
            loadingPlan={loadingPlan}
            onChange={updateProfile}
            onUseLocation={handleUseLocation}
            onSubmit={() => generatePlan(language)}
          />
        </div>

        <div className="lg:col-span-7 space-y-6">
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

          <WhatIfSimulator
            profile={profile}
            aqiData={aqiData}
            language={language}
          />

          <FollowUpChat
            profile={profile}
            aqiData={aqiData}
            plan={plan}
            language={language}
          />
        </div>
      </main>

      {/* Disclaimer Footer */}
      <footer className="border-t-2 border-zinc-950 dark:border-purple-500 bg-white dark:bg-[#0e091b] py-4 px-4">
        <p className="max-w-6xl mx-auto text-xs font-mono text-zinc-700 dark:text-purple-300 text-center">
          {t.disclaimer}
        </p>
      </footer>
    </div>
  );
}
