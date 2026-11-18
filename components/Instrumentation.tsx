const instruments = [
  "PurpleAir sensors",
  "Aerosol Chemical Speciation Monitor (ACSM)",
  "Scanning Electrical Mobility Spectrometer (SEMS)",
  "QuantAQ sensors",
  "Meteorological sensor",
];

export default function Instrumentation() {
  return (
    <section id="instruments" className="container instruments">
      <div className="section-head">
        <h2>Instrumentation</h2>
      </div>
      <div className="instrument-grid">
        {instruments.map((instrument) => (
          <div key={instrument} className="instrument">
            <div className="placeholder instrument-photo">[PHOTO]</div>
            <p className="instrument-name">{instrument}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
