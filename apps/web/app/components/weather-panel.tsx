"use client";

import { useEffect, useMemo, useState } from "react";

type Forecast = {
  provider: string;
  retrieved_at: string;
  data_quality: string;
  disclaimer: string;
  current?: {
    temperature_2m?: number;
    apparent_temperature?: number;
    relative_humidity_2m?: number;
    precipitation?: number;
    wind_speed_10m?: number;
    weather_code?: number;
  };
  current_units?: Record<string, string>;
  daily?: {
    time?: string[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    precipitation_probability_max?: number[];
    precipitation_sum?: number[];
    weather_code?: number[];
  };
  daily_units?: Record<string, string>;
};

const locations = [
  { name: "Harare", latitude: -17.8252, longitude: 31.0335 },
  { name: "Mutare", latitude: -18.9707, longitude: 32.6709 },
  { name: "Bulawayo", latitude: -20.1325, longitude: 28.6265 },
  { name: "Gweru", latitude: -19.45, longitude: 29.8167 },
  { name: "Marondera", latitude: -18.1853, longitude: 31.5519 },
  { name: "Bindura", latitude: -17.3019, longitude: 31.3306 },
  { name: "Chinhoyi", latitude: -17.3667, longitude: 30.2 },
];

function weatherLabel(code?: number) {
  if (code === undefined) return "Conditions unavailable";
  if (code === 0) return "Clear sky";
  if ([1, 2, 3].includes(code)) return "Partly cloudy";
  if ([45, 48].includes(code)) return "Fog";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "Rain showers";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "Snow";
  if ([95, 96, 99].includes(code)) return "Thunderstorms";
  return "Variable conditions";
}

function dayLabel(date: string) {
  return new Intl.DateTimeFormat("en-ZW", { weekday: "short", timeZone: "Africa/Harare" }).format(new Date(date + "T12:00:00+02:00"));
}

export function WeatherPanel() {
  const [location, setLocation] = useState("Harare");
  const [data, setData] = useState<Forecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const selected = useMemo(() => locations.find((item) => item.name === location) ?? locations[0], [location]);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError("");
      setData(null);
      try {
        const base = process.env.NEXT_PUBLIC_AGROSAVE_API_URL ?? "https://chengetai-zim-fmmxuua9y-wgmasvix-hues-projects.vercel.app";
        const url = new URL("/api/v1/weather/forecast", base);
        url.searchParams.set("latitude", String(selected.latitude));
        url.searchParams.set("longitude", String(selected.longitude));
        url.searchParams.set("days", "7");
        const response = await fetch(url, { signal: controller.signal, cache: "no-store" });
        if (!response.ok) throw new Error("Weather service is temporarily unavailable.");
        const result = (await response.json()) as Forecast;
        if (!result.current || !result.daily) throw new Error("Weather provider returned incomplete data.");
        setData(result);
      } catch (cause) {
        if (cause instanceof Error && cause.name === "AbortError") return;
        setError(cause instanceof Error ? cause.message : "Unable to load weather data.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [selected]);

  return (
    <section className="weather-panel" aria-labelledby="weather-heading">
      <div className="weather-head">
        <div>
          <div className="eyebrow">LIVE EXTERNAL DATA · WEATHER</div>
          <h2 id="weather-heading">Local conditions</h2>
        </div>
        <label className="location-select">
          <span className="sr-only">Choose location</span>
          <select value={location} onChange={(event) => setLocation(event.target.value)}>
            {locations.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
          </select>
        </label>
      </div>

      {loading && <div className="weather-message" role="status"><span className="loading-pulse" /> Loading forecast for {location}…</div>}
      {!loading && error && <div className="weather-message weather-error" role="status"><strong>Weather unavailable</strong><span>{error} Try again shortly.</span></div>}
      {!loading && data && (
        <>
          <div className="weather-current">
            <div className="weather-now">
              <span className="weather-symbol" aria-hidden="true">☀</span>
              <div><strong>{Math.round(data.current?.temperature_2m ?? 0)}°C</strong><span>{weatherLabel(data.current?.weather_code)}</span></div>
            </div>
            <div className="weather-metrics">
              <div><span>Feels like</span><strong>{Math.round(data.current?.apparent_temperature ?? 0)}°C</strong></div>
              <div><span>Humidity</span><strong>{Math.round(data.current?.relative_humidity_2m ?? 0)}%</strong></div>
              <div><span>Wind</span><strong>{Math.round(data.current?.wind_speed_10m ?? 0)} km/h</strong></div>
              <div><span>Rain now</span><strong>{(data.current?.precipitation ?? 0).toFixed(1)} mm</strong></div>
            </div>
          </div>
          <div className="forecast-strip">
            {(data.daily?.time ?? []).slice(0, 7).map((date, index) => (
              <div className="forecast-day" key={date}>
                <span>{index === 0 ? "Today" : dayLabel(date)}</span>
                <span className="forecast-icon" aria-hidden="true">{[61,63,65,80,81,82,95,96,99].includes(data.daily?.weather_code?.[index] ?? -1) ? "☂" : "◌"}</span>
                <strong>{Math.round(data.daily?.temperature_2m_max?.[index] ?? 0)}°</strong>
                <small>{Math.round(data.daily?.temperature_2m_min?.[index] ?? 0)}°</small>
                <small className="rain-chance">{data.daily?.precipitation_probability_max?.[index] ?? 0}% rain</small>
              </div>
            ))}
          </div>
          <div className="weather-source"><span>Source: {data.provider}</span><span>Forecast model · Not a station observation</span></div>
          <p className="weather-disclaimer">{data.disclaimer}</p>
        </>
      )}
    </section>
  );
}
