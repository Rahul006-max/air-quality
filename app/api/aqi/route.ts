import { NextResponse } from "next/server";
import { CITY_DEFAULT_AQI, getIndianAqiCategory } from "@/lib/aqi";
import type { AqiData } from "@/lib/types";

async function reverseGeocodeCity(
  lat: string,
  lon: string
): Promise<{ city: string; locality?: string } | null> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
        lat
      )}&lon=${encodeURIComponent(lon)}`,
      {
        headers: {
          "User-Agent": "SmogShield/1.0 (air-quality-assistant)",
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const addr = data?.address;
    if (!addr) return null;

    const city =
      addr.city ||
      addr.town ||
      addr.municipality ||
      addr.state_district ||
      addr.county ||
      addr.state;
    const locality =
      addr.suburb || addr.neighbourhood || addr.residential || addr.village;

    if (!city) return null;
    return { city: String(city), locality: locality ? String(locality) : undefined };
  } catch {
    return null;
  }
}

async function fetchWaqiLive(
  token: string,
  city: string,
  lat: string | null,
  lon: string | null
): Promise<AqiData | null> {
  const target = lat && lon ? `geo:${lat};${lon}` : encodeURIComponent(city);
  const res = await fetch(
    `https://api.waqi.info/feed/${target}/?token=${encodeURIComponent(token)}`,
    { cache: "no-store" }
  );

  if (res.ok) {
    const json = await res.json();
    if (json?.status === "ok" && typeof json?.data?.aqi === "number") {
      const aqiVal = Math.max(0, Math.round(json.data.aqi));
      const dominant =
        typeof json.data.dominentpol === "string"
          ? json.data.dominentpol.toUpperCase()
          : "PM2.5";
      const stationName =
        typeof json.data.city?.name === "string" ? json.data.city.name : city;
      const timestamp =
        typeof json.data.time?.iso === "string"
          ? json.data.time.iso
          : new Date().toISOString();

      return {
        aqi: aqiVal,
        category: getIndianAqiCategory(aqiVal),
        dominantPollutant: dominant,
        stationName,
        timestamp,
        source: "waqi",
        city: stationName.split(",")[0].trim() || city,
      };
    }
  }

  // Fallback to WAQI station search by keyword when direct feed slug fails
  if (!lat && !lon && city) {
    const searchRes = await fetch(
      `https://api.waqi.info/search/?keyword=${encodeURIComponent(
        city
      )}&token=${encodeURIComponent(token)}`,
      { cache: "no-store" }
    );
    if (searchRes.ok) {
      const searchJson = await searchRes.json();
      if (searchJson?.status === "ok" && Array.isArray(searchJson.data)) {
        const match = searchJson.data.find(
          (item: { aqi?: string | number }) =>
            item?.aqi !== "-" && Number.isFinite(Number(item?.aqi))
        );
        if (match) {
          const aqiVal = Math.max(0, Math.round(Number(match.aqi)));
          const stationName = String(match.station?.name || city);
          return {
            aqi: aqiVal,
            category: getIndianAqiCategory(aqiVal),
            dominantPollutant: "PM2.5",
            stationName,
            timestamp: match.time?.stime || new Date().toISOString(),
            source: "waqi",
            city: stationName.split(",")[0].trim() || city,
          };
        }
      }
    }
  }

  return null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  let city = (searchParams.get("city") || "Delhi").trim();
  let locality: string | undefined;
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");

  const token = process.env.WAQI_TOKEN?.trim();

  if (token) {
    try {
      const live = await fetchWaqiLive(token, city, lat, lon);
      if (live) {
        return NextResponse.json({ data: live });
      }
    } catch {
      // Fall through to reverse geocode / manual default
    }
  }

  if (lat && lon) {
    const geo = await reverseGeocodeCity(lat, lon);
    if (geo) {
      city = geo.city;
      locality = geo.locality;
      if (token) {
        try {
          const liveByCity = await fetchWaqiLive(token, city, null, null);
          if (liveByCity) {
            return NextResponse.json({ data: liveByCity, locality });
          }
        } catch {
          // Continue to manual fallback
        }
      }
    }
  }

  const normalized = city.toLowerCase();
  const preset = CITY_DEFAULT_AQI[normalized] ?? { aqi: 180, pollutant: "PM2.5" };
  const fallback: AqiData = {
    aqi: preset.aqi,
    category: getIndianAqiCategory(preset.aqi),
    dominantPollutant: preset.pollutant,
    stationName: locality
      ? `${locality}, ${city} (manual estimate)`
      : `${city} (manual estimate)`,
    timestamp: new Date().toISOString(),
    source: "manual",
    city,
  };

  return NextResponse.json({
    data: fallback,
    locality,
    notice: token
      ? "Live WAQI station unavailable for this query; using editable manual estimate."
      : "WAQI_TOKEN not configured; using editable manual AQI estimate.",
  });
}
