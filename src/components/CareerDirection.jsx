export default function CareerDirection() {
  return (
    <section className="section" id="direction">
      <div className="section__head">
        <p className="eyebrow">Career direction</p>
        <h2>From a solid product foundation toward frontend engineering depth.</h2>
      </div>
      <div className="path">
        <article className="path__stage">
          <p className="path__label">Current foundation</p>
          <h3>Frontend Developer at Zoho</h3>
          <p>JavaScript · React · Ember · APIs · Product development</p>
        </article>
        <div className="path__arrow" aria-hidden="true">
          →
        </div>
        <article className="path__stage path__stage--next">
          <p className="path__label">Next level</p>
          <h3>Frontend Engineer</h3>
          <p>React architecture · Browser internals · Performance · Network management · Reliability</p>
        </article>
      </div>
      <p className="section__intro path__note">
        Target roles: Frontend Developer, Frontend Engineer, and React Engineer.
        Preferred locations are Chennai and Bengaluru.
      </p>
    </section>
  );
}
