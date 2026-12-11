import { experience } from "../data/site.js";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section__head">
        <p className="eyebrow">Experience</p>
        <h2>Professional experience</h2>
      </div>
      <article className="job">
        <header className="job__header">
          <div>
            <h3>{experience.title}</h3>
            <p className="job__company">{experience.company}</p>
          </div>
          <div className="job__meta">
            <p>{experience.duration}</p>
            <p>{experience.location}</p>
          </div>
        </header>
        <p className="job__product">Product: {experience.product}</p>
        <p className="callout">{experience.highlight}</p>
        <ul className="job__points">
          {experience.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}
