import { skillGroups } from "../data/site.js";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section__head">
        <p className="eyebrow">Skills</p>
        <h2>Technical skills</h2>
        <p className="section__intro">
          Grouped by how I use them. HTTP, REST, caching, and network behavior sit
          with frontend systems knowledge. Node.js and MySQL are familiarity, not a
          backend role.
        </p>
      </div>
      <div className="skill-grid">
        {skillGroups.map((group) => (
          <article className="card" key={group.title}>
            <h3>{group.title}</h3>
            <p className="card__note">{group.note}</p>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
