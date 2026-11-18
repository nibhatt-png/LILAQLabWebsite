const people = [
  { name: "[NAME]", role: "[ROLE]" },
  { name: "[NAME]", role: "[ROLE]" },
  { name: "[NAME]", role: "[ROLE]" },
  { name: "[NAME]", role: "[ROLE]" },
  { name: "[NAME]", role: "[ROLE]" },
];

export default function People() {
  return (
    <section id="team" className="container people">
      <div className="section-head">
        <h2>People</h2>
        <a href="#team">Full team &amp; alumni</a>
      </div>
      <div className="people-grid">
        {people.map((person, i) => (
          <div key={i} className="person">
            <div className="placeholder person-photo">[PHOTO]</div>
            <div>
              <p className="person-name">{person.name}</p>
              <p className="person-role">{person.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
