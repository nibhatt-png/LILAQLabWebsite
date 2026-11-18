import { AQI_COLORS, OFFLINE_COLOR, pm25ToAqi, type AqiLevel } from "./aqi";
import CampusMap from "./CampusMap";
import { projectToMap } from "./campusMapData";
import { fetchCurrentReadings } from "@/lib/purpleair";

const legend: { level: AqiLevel; label: string }[] = [
  { level: "good", label: "Good" },
  { level: "moderate", label: "Moderate" },
  { level: "usg", label: "Unhealthy for sensitive groups" },
];

export default async function SensorMap() {
  const readings = await fetchCurrentReadings();

  return (
    <section id="map" className="container map-section">
      <div className="map-head">
        <h3>Sensors on campus</h3>
        <div className="legend">
          {legend.map((item) => (
            <span key={item.level}>
              <span aria-hidden="true" className="dot" style={{ width: 10, height: 10, background: AQI_COLORS[item.level] }} />
              {item.label}
            </span>
          ))}
        </div>
      </div>
      <div
        role="img"
        aria-label="Map of Harvey Mudd College campus with PurpleAir sensors colored by air quality"
        className="map"
      >
        <CampusMap />
        <span className="map-credit">© OpenStreetMap contributors</span>
        {readings.map(({ sensor, pm25 }) => {
          const current = pm25 == null ? null : pm25ToAqi(pm25);
          const { x, y } = projectToMap(sensor.lat, sensor.lon);
          return (
            <div key={sensor.id}>
              <span
                className="sensor"
                title={`${sensor.name}${current ? "" : " (offline)"}`}
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <span
                  aria-hidden="true"
                  className="dot sensor-dot"
                  style={{ background: current ? AQI_COLORS[current.level] : OFFLINE_COLOR }}
                />
                {current?.aqi ?? "—"}
              </span>
              <span
                className="sensor-label"
                style={{
                  left: `calc(${x}% + var(--m) * ${sensor.labelX}px)`,
                  top: `calc(${y}% + var(--m) * ${sensor.labelY}px)`,
                }}
              >
                {sensor.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
