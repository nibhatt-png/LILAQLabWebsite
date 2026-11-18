import { AQI_ADVICE, AQI_COLORS, AQI_LABELS, OFFLINE_COLOR, pm25ToAqi } from "./aqi";
import { average, fetchCurrentReadings } from "@/lib/purpleair";

const fmt = (v: number | null) => (v == null ? "—" : v.toFixed(1));

export default async function LiveAir() {
  const readings = await fetchCurrentReadings();
  const pm25 = average(readings.map((r) => r.pm25));
  const current = pm25 == null ? null : pm25ToAqi(pm25);
  const reporting = readings.filter((r) => r.pm25 != null).length;

  // PM10 and PM1 aren't measured yet; fill these in once an instrument reports them.
  const pm10: number | null = null;
  const pm1: number | null = null;

  const particulates = [
    { label: "PM2.5", value: fmt(pm25) },
    { label: "PM10", value: fmt(pm10) },
    { label: "PM1", value: fmt(pm1) },
  ];

  return (
    <section id="data" className="container live">
      <div className="section-head">
        <h2>The air right now</h2>
      </div>
      <div className="live-grid">
        <div className="live-main">
          <div className="aqi">
            <span className="mono metric-label">US AQI</span>
            <span className="aqi-value">{current?.aqi ?? "—"}</span>
          </div>
          <div className="aqi-summary">
            <span className="aqi-status">
              <span
                aria-hidden="true"
                className="dot"
                style={{ width: 12, height: 12, background: current ? AQI_COLORS[current.level] : OFFLINE_COLOR }}
              />
              {current ? AQI_LABELS[current.level] : "Sensors offline"}
            </span>
            <p>
              {current
                ? AQI_ADVICE[current.level]
                : "We can't reach our campus sensors right now. Check back in a few minutes."}
            </p>
            {current && (
              <p className="mono metric-label">
                Average of {reporting} PurpleAir sensor{reporting === 1 ? "" : "s"} · 10-minute PM2.5
              </p>
            )}
          </div>
        </div>
        {particulates.map((pm) => (
          <div key={pm.label} className="metric">
            <span className="mono metric-label">{pm.label}</span>
            <span className="metric-value">{pm.value}</span>
            <span className="metric-unit">µg/m³</span>
          </div>
        ))}
      </div>
    </section>
  );
}
