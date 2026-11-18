const sizes = [
  { name: "Human hair", value: "~70 µm", diameter: 150, color: "#E2DBF5" },
  { name: "PM10", value: "10 µm", diameter: 40, color: "#B6A6EA" },
  { name: "PM2.5", value: "2.5 µm", diameter: 16, color: "#6A4BD1" },
  { name: "PM1", value: "1 µm", diameter: 7, color: "#1C1830" },
];

export default function Learn() {
  return (
    <section id="learn" className="learn">
      <div className="container learn-inner">
        <div className="learn-copy">
          <h2>How small is PM2.5?</h2>
          <p>
            Particulate matter is named by size. PM2.5 particles are about 30 times thinner than a human
            hair, small enough to travel deep into your lungs.
          </p>
          <p>
            PM2.5 is at the center of our work. We track it across campus with PurpleAir and QuantAQ
            sensors, use our ACSM to find out what those particles are made of, build devices that pull
            them out of the air, and study how people understand and respond to it.
          </p>
        </div>
        <div
          role="img"
          aria-label="Size comparison: human hair about 70 microns, PM10 10 microns, PM2.5 2.5 microns, PM1 1 micron"
          className="sizes"
        >
          {sizes.map((size) => (
            <div key={size.name} className="size">
              <span className="dot" style={{ width: size.diameter, height: size.diameter, background: size.color }} />
              <span className="size-name">{size.name}</span>
              <span className="mono size-value">{size.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
