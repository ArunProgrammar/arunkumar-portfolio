import { engineeringInterests } from "../data/site.js";

export default function EngineeringFocus() {
  return (
    <section className="section" id="interests">
      <div className="section__head">
        <p className="eyebrow">Engineering interests</p>
        <h2>Where I am deepening my frontend engineering.</h2>
        <p className="section__intro">
          Product work already covers JavaScript, React, Ember, component
          architecture, state, APIs, responsive UI, and browser debugging. The areas
          below are what I am actively learning — not claims of advanced expertise in
          browser internals or performance engineering.
        </p>
      </div>
      <div className="interest-grid">
        {engineeringInterests.map((item) => (
          <article className="interest" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
