import { education } from "../data/site.js";

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="section__head">
        <p className="eyebrow">Education</p>
        <h2>Education</h2>
      </div>
      <ol className="timeline">
        {education.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p className="timeline__place">{item.place}</p>
            <p>{item.detail}</p>
            <p className="timeline__time">{item.duration}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
