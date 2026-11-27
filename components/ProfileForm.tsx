"use client";

import { LocateFixed, Sparkles } from "lucide-react";
import { UI_COPY } from "@/lib/i18n";
import type {
  BudgetLevel,
  CommuteType,
  FuelType,
  HomeType,
  HouseholdProfile,
  Language,
} from "@/lib/types";

interface ProfileFormProps {
  profile: HouseholdProfile;
  language: Language;
  locating: boolean;
  locationError?: string;
  loadingPlan: boolean;
  onChange: (next: HouseholdProfile) => void;
  onUseLocation: () => void;
  onSubmit: () => void;
}

export function ProfileForm({
  profile,
  language,
  locating,
  locationError,
  loadingPlan,
  onChange,
  onUseLocation,
  onSubmit,
}: ProfileFormProps) {
  const t = UI_COPY[language];

  const updateMember = (key: keyof HouseholdProfile["members"]) => {
    onChange({
      ...profile,
      members: { ...profile.members, [key]: !profile.members[key] },
    });
  };

  const inputClass =
    "w-full border-2 border-zinc-950 dark:border-purple-500 bg-white dark:bg-zinc-900 px-3 py-2 text-sm font-medium text-zinc-950 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#39ff14]";

  return (
    <section
      aria-labelledby="profile-heading"
      className="brutal-card bg-white dark:bg-[#140e24] p-5"
    >
      <div className="flex items-center justify-between border-b-2 border-zinc-950 dark:border-purple-500 pb-2.5 mb-4">
        <h2
          id="profile-heading"
          className="text-base font-black uppercase tracking-wider text-zinc-950 dark:text-[#39ff14] font-mono"
        >
          [02] {t.profileTitle}
        </h2>
        <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 bg-purple-700 text-[#39ff14] border border-zinc-950">
          LOCAL_SAVE
        </span>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="space-y-4"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label
              htmlFor="city-input"
              className="text-xs font-bold uppercase tracking-wide font-mono text-zinc-800 dark:text-purple-200"
            >
              {t.cityLabel}
            </label>
            <button
              type="button"
              onClick={onUseLocation}
              disabled={locating}
              className="brutal-btn inline-flex items-center gap-1.5 bg-[#39ff14] text-zinc-950 px-2.5 py-1 text-xs font-black uppercase font-mono disabled:opacity-50 cursor-pointer"
            >
              <LocateFixed className="w-3.5 h-3.5" aria-hidden="true" />
              {locating ? t.locating : t.useLocation}
            </button>
          </div>
          <input
            id="city-input"
            type="text"
            required
            value={profile.city}
            onChange={(e) => onChange({ ...profile, city: e.target.value })}
            placeholder="Delhi, Bengaluru, Mumbai..."
            className={inputClass}
          />
          {locationError && (
            <p
              role="alert"
              className="mt-1.5 text-xs font-mono font-bold bg-amber-200 dark:bg-amber-950 text-zinc-950 dark:text-amber-200 border border-zinc-950 px-2 py-1"
            >
              {locationError}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="locality-input"
            className="block text-xs font-bold uppercase tracking-wide font-mono text-zinc-800 dark:text-purple-200 mb-1"
          >
            {t.localityLabel}
          </label>
          <input
            id="locality-input"
            type="text"
            value={profile.locality ?? ""}
            onChange={(e) => onChange({ ...profile, locality: e.target.value })}
            placeholder="e.g., Rohini, Indiranagar"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="home-type"
              className="block text-xs font-bold uppercase tracking-wide font-mono text-zinc-800 dark:text-purple-200 mb-1"
            >
              {t.homeTypeLabel}
            </label>
            <select
              id="home-type"
              value={profile.homeType}
              onChange={(e) =>
                onChange({ ...profile, homeType: e.target.value as HomeType })
              }
              className={inputClass}
            >
              <option value="apartment">Apartment / Flat</option>
              <option value="house">Independent House</option>
              <option value="pg">PG / Shared Room</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="commute-type"
              className="block text-xs font-bold uppercase tracking-wide font-mono text-zinc-800 dark:text-purple-200 mb-1"
            >
              {t.commuteLabel}
            </label>
            <select
              id="commute-type"
              value={profile.commute}
              onChange={(e) =>
                onChange({ ...profile, commute: e.target.value as CommuteType })
              }
              className={inputClass}
            >
              <option value="bus-metro">Bus / Metro</option>
              <option value="car">Car</option>
              <option value="two-wheeler">Two-wheeler</option>
              <option value="walk-cycle">Walk / Cycle</option>
              <option value="wfh">Work from Home</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="fuel-type"
              className="block text-xs font-bold uppercase tracking-wide font-mono text-zinc-800 dark:text-purple-200 mb-1"
            >
              {t.fuelLabel}
            </label>
            <select
              id="fuel-type"
              value={profile.fuel}
              onChange={(e) =>
                onChange({ ...profile, fuel: e.target.value as FuelType })
              }
              className={inputClass}
            >
              <option value="lpg">LPG Cylinder / Piped Gas</option>
              <option value="induction">Electric / Induction</option>
              <option value="wood-biomass">Wood / Biomass / Coal</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="budget-level"
              className="block text-xs font-bold uppercase tracking-wide font-mono text-zinc-800 dark:text-purple-200 mb-1"
            >
              {t.budgetLabel}
            </label>
            <select
              id="budget-level"
              value={profile.budget}
              onChange={(e) =>
                onChange({ ...profile, budget: e.target.value as BudgetLevel })
              }
              className={inputClass}
            >
              <option value="low">Low (DIY & zero-cost first)</option>
              <option value="medium">Medium (Moderate upgrades)</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>
        </div>

        <fieldset>
          <legend className="text-xs font-bold uppercase tracking-wide font-mono text-zinc-800 dark:text-purple-200 mb-2">
            {t.membersLabel}
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ["children", "Children"],
                ["elderly", "Elderly (60+)"],
                ["asthma", "Asthma / Breathing"],
                ["pets", "Pets"],
              ] as const
            ).map(([key, label]) => {
              const checked = profile.members[key];
              return (
                <label
                  key={key}
                  className={`flex items-center gap-2 border-2 px-3 py-2 text-xs font-bold uppercase font-mono cursor-pointer transition-colors ${
                    checked
                      ? "border-zinc-950 dark:border-[#39ff14] bg-purple-700 text-[#39ff14]"
                      : "border-zinc-950 dark:border-purple-600 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-200 hover:bg-purple-100 dark:hover:bg-purple-950"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => updateMember(key)}
                    className="h-4 w-4 accent-[#39ff14]"
                  />
                  <span>{label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="household-note"
            className="block text-xs font-bold uppercase tracking-wide font-mono text-zinc-800 dark:text-purple-200 mb-1"
          >
            {t.noteLabel}
          </label>
          <textarea
            id="household-note"
            rows={2}
            value={profile.note}
            onChange={(e) => onChange({ ...profile, note: e.target.value })}
            placeholder={t.notePlaceholder}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={loadingPlan}
          className="brutal-btn w-full inline-flex items-center justify-center gap-2 bg-purple-700 hover:bg-purple-600 text-[#39ff14] font-black uppercase tracking-wider font-mono py-3 px-4 text-sm disabled:opacity-60 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          {loadingPlan ? "GENERATING..." : t.ctaButton}
        </button>
      </form>
    </section>
  );
}
