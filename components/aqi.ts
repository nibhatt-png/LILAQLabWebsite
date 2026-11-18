export const AQI_COLORS = {
  good: "#22C55E",
  moderate: "#EAB308",
  usg: "#F97316",
  unhealthy: "#EF4444",
  veryUnhealthy: "#8F3F97",
  hazardous: "#7E0023",
} as const;

export type AqiLevel = keyof typeof AQI_COLORS;

export const OFFLINE_COLOR = "#A1A1AA";

export const AQI_LABELS: Record<AqiLevel, string> = {
  good: "Good",
  moderate: "Moderate",
  usg: "Unhealthy for sensitive groups",
  unhealthy: "Unhealthy",
  veryUnhealthy: "Very unhealthy",
  hazardous: "Hazardous",
};

export const AQI_ADVICE: Record<AqiLevel, string> = {
  good: "Clean air. A good time to walk to class, go for a run, or open your windows.",
  moderate: "Acceptable air. People unusually sensitive to pollution may want to take it easier outdoors.",
  usg: "People with asthma, heart or lung conditions, kids and older adults should limit long or hard outdoor activity.",
  unhealthy: "Everyone may start to feel effects. Keep outdoor exertion short and consider closing windows.",
  veryUnhealthy: "Health alert. Avoid hard outdoor activity and keep windows closed.",
  hazardous: "Emergency conditions. Stay indoors with windows closed and filtered air if you can.",
};

// US EPA PM2.5 breakpoints (2024 revision): [concLow, concHigh, aqiLow, aqiHigh, level]
const BREAKPOINTS: [number, number, number, number, AqiLevel][] = [
  [0.0, 9.0, 0, 50, "good"],
  [9.1, 35.4, 51, 100, "moderate"],
  [35.5, 55.4, 101, 150, "usg"],
  [55.5, 125.4, 151, 200, "unhealthy"],
  [125.5, 225.4, 201, 300, "veryUnhealthy"],
  [225.5, 325.4, 301, 500, "hazardous"],
];

/** US AQI and category for a PM2.5 concentration in µg/m³. */
export function pm25ToAqi(pm25: number): { aqi: number; level: AqiLevel } {
  const c = Math.floor(Math.max(0, pm25) * 10) / 10; // EPA truncates to 0.1
  for (const [cLo, cHi, aLo, aHi, level] of BREAKPOINTS) {
    if (c <= cHi) {
      return { aqi: Math.round(((aHi - aLo) / (cHi - cLo)) * (c - cLo) + aLo), level };
    }
  }
  return { aqi: 500, level: "hazardous" };
}
