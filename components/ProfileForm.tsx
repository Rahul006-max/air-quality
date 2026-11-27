"use client";

import { LocateFixed } from "lucide-react";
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

  const fieldClass =
    "w-full rounded-[12px] border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--ink)]";

  return (
    <section id="household-form" aria-labelledby="profile-heading" className="ss-card p-6">
      <h2 id="profile-heading" className="text-xl font-bold text-[var(--ink)] mb-5">
        {t.profileTitle}
      </h2>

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
              className="text-sm font-medium text-[var(--ink)]"
            >
              {t.cityLabel}
            </label>
            <button
              type="button"
              onClick={onUseLocation}
              disabled={locating}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-sm font-medium text-[var(--ink)] disabled:opacity-50 cursor-pointer"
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
            className={fieldClass}
          />
          {locationError && (
            <p
              role="alert"
              className="mt-1.5 rounded-[12px] border px-3 py-2 text-sm"
              style={{
                backgroundColor: "var(--warn-bg)",
                borderColor: "var(--warn-border)",
                color: "var(--warn-ink)",
              }}
            >
              {locationError}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="locality-input"
            className="block text-sm font-medium text-[var(--ink)] mb-1.5"
          >
            {t.localityLabel}
          </label>
          <input
            id="locality-input"
            type="text"
            value={profile.locality ?? ""}
            onChange={(e) => onChange({ ...profile, locality: e.target.value })}
            placeholder="e.g., Rohini, Indiranagar"
            className={fieldClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="home-type"
              className="block text-sm font-medium text-[var(--ink)] mb-1.5"
            >
              {t.homeTypeLabel}
            </label>
            <select
              id="home-type"
              value={profile.homeType}
              onChange={(e) =>
                onChange({ ...profile, homeType: e.target.value as HomeType })
              }
              className={fieldClass}
            >
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="pg">PG / Shared</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="commute-type"
              className="block text-sm font-medium text-[var(--ink)] mb-1.5"
            >
              {t.commuteLabel}
            </label>
            <select
              id="commute-type"
              value={profile.commute}
              onChange={(e) =>
                onChange({ ...profile, commute: e.target.value as CommuteType })
              }
              className={fieldClass}
            >
              <option value="bus-metro">Bus / Metro</option>
              <option value="car">Car</option>
              <option value="two-wheeler">Two-wheeler</option>
              <option value="walk-cycle">Walk / Cycle</option>
              <option value="wfh">Work from home</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="fuel-type"
              className="block text-sm font-medium text-[var(--ink)] mb-1.5"
            >
              {t.fuelLabel}
            </label>
            <select
              id="fuel-type"
              value={profile.fuel}
              onChange={(e) =>
                onChange({ ...profile, fuel: e.target.value as FuelType })
              }
              className={fieldClass}
            >
              <option value="lpg">LPG / Piped gas</option>
              <option value="induction">Induction</option>
              <option value="wood-biomass">Wood / Biomass</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="budget-level"
              className="block text-sm font-medium text-[var(--ink)] mb-1.5"
            >
              {t.budgetLabel}
            </label>
            <select
              id="budget-level"
              value={profile.budget}
              onChange={(e) =>
                onChange({ ...profile, budget: e.target.value as BudgetLevel })
              }
              className={fieldClass}
            >
              <option value="low">Low (DIY first)</option>
              <option value="medium">Medium</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-[var(--ink)] mb-2">
            {t.membersLabel}
          </legend>
          <div className="grid grid-cols-2 gap-2.5">
            {(
              [
                ["children", "Children"],
                ["elderly", "Adults 60+"],
                ["asthma", "Asthma"],
                ["pets", "Pets"],
              ] as const
            ).map(([key, label]) => {
              const checked = profile.members[key];
              return (
                <label
                  key={key}
                  className="flex items-center gap-2.5 rounded-[12px] border px-3 py-2.5 text-sm cursor-pointer"
                  style={{
                    borderColor: checked ? "var(--ok)" : "var(--line)",
                    backgroundColor: checked
                      ? "color-mix(in srgb, var(--ok) 12%, transparent)"
                      : "var(--bg)",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => updateMember(key)}
                    style={{ accentColor: "var(--ok)" }}
                    className="h-4 w-4 rounded"
                  />
                  <span className="font-medium text-[var(--ink)]">{label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="household-note"
            className="block text-sm font-medium text-[var(--ink)] mb-1.5"
          >
            {t.noteLabel}
          </label>
          <textarea
            id="household-note"
            rows={2}
            value={profile.note}
            onChange={(e) => onChange({ ...profile, note: e.target.value })}
            placeholder={t.notePlaceholder}
            className={fieldClass}
          />
        </div>

        <button
          type="submit"
          disabled={loadingPlan}
          className="w-full rounded-[14px] bg-[var(--ink)] text-[var(--surface)] font-semibold py-3 px-5 text-base disabled:opacity-60 cursor-pointer"
        >
          {loadingPlan ? "Generating plan..." : t.ctaButton}
        </button>
      </form>
    </section>
  );
}
