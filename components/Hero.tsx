export default function Hero() {
  return (
    <>
      <section id="top" className="container hero">
        <div className="hero-top">
          <h1>LILAQ</h1>
          <img
            src="/lilaq-logo-large.png"
            alt="LILAQ: The Lab for Investigations of Local Air Quality, Harvey Mudd College"
            width={800}
            height={800}
            className="hero-logo"
          />
        </div>
        <div className="hero-row">
          <p className="hero-lede">
            At Harvey Mudd College, we engineer devices that improve air quality, figure out the best
            ways to measure it, and study how people understand and act on the air they breathe.
          </p>
          <div className="hero-actions">
            <a href="#data" className="btn btn-primary">
              Today&apos;s air quality
            </a>
            <a href="#projects" className="btn btn-secondary">
              Our research
            </a>
          </div>
        </div>
      </section>
      <div className="container">
        <div className="placeholder hero-photo">[WIDE PHOTO: the rooftop instruments, or the team at work]</div>
      </div>
    </>
  );
}
