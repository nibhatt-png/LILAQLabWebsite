// Server-only: reads the PurpleAir API key from the environment.
// Never import this from a "use client" component.

export interface SensorConfig {
  id: number;
  name: string;
  /** Where the sensor is installed. Placed on the map with projectToMap. */
  lat: number;
  lon: number;
  /** Name label offset from the marker, in px at full map size. */
  labelX: number;
  labelY: number;
}

// Campus PurpleAir sensors. Locations come from each sensor's PurpleAir listing.
export const SENSORS: SensorConfig[] = [
  // Moved from Drinkward 309 to the Shanahan exterior on 11/7/26.
  { id: 327489, name: "LILAQ-04 Shanahan", lat: 34.106415, lon: -117.711006, labelX: -78, labelY: 32 },
  // Moved from Drinkward to Hixon Court on 11/7/26.
  { id: 327491, name: "LILAQ-06 Hixon Court", lat: 34.106068, lon: -117.71199, labelX: -90, labelY: 32 },
  // Jacobs roof (temporarily Parsons).
  { id: 176211, name: "Jacobs 3", lat: 34.105663, lon: -117.711845, labelX: -34, labelY: 32 },
];

export interface CurrentReading {
  sensor: SensorConfig;
  /** 10-minute average PM2.5 in µg/m³; null if the sensor isn't reporting. */
  pm25: number | null;
}

// PurpleAir sensors report every two minutes.
const REVALIDATE_SECONDS = 120;
// A sensor that hasn't reported for this long counts as offline.
const STALE_SECONDS = 60 * 60;

export function hasApiKey() {
  return Boolean(process.env.PURPLEAIR_API_KEY);
}

/**
 * Latest readings for every sensor in one request. Next's fetch cache keeps
 * this to at most one PurpleAir call per two minutes, and identical fetches in
 * the same render (LiveAir + SensorMap) are deduplicated.
 */
export async function fetchCurrentReadings(): Promise<CurrentReading[]> {
  const offline = SENSORS.map((sensor) => ({ sensor, pm25: null }));
  if (!hasApiKey()) return offline;

  const params = new URLSearchParams({
    show_only: SENSORS.map((s) => s.id).join(","),
    fields: "last_seen,pm2.5_10minute",
  });

  try {
    const res = await fetch(`https://api.purpleair.com/v1/sensors?${params}`, {
      headers: { "X-API-Key": process.env.PURPLEAIR_API_KEY ?? "" },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return offline;
    const body = await res.json();

    const col = (name: string) => body.fields.indexOf(name);
    const idIdx = col("sensor_index");
    const seenIdx = col("last_seen");
    const pm25Idx = col("pm2.5_10minute");
    const rows = body.data as (number | null)[][];

    return SENSORS.map((sensor) => {
      const row = rows.find((r) => r[idIdx] === sensor.id);
      const reporting =
        row != null && body.time_stamp - (row[seenIdx] ?? 0) < STALE_SECONDS;
      return { sensor, pm25: reporting ? row[pm25Idx] ?? null : null };
    });
  } catch {
    return offline;
  }
}

/** Mean of the non-null values, or null if there are none. */
export function average(values: (number | null)[]): number | null {
  const present = values.filter((v): v is number => v != null);
  return present.length ? present.reduce((a, b) => a + b, 0) / present.length : null;
}
