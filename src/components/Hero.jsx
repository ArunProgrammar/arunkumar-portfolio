import { Mail, Linkedin, MapPin } from "lucide-react";
import { LINKEDIN_URL, profile } from "../data/site.js";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__copy">
        <p className="eyebrow">Zoho Corporation · LMS product</p>
        <h1>{profile.name}</h1>
        <p className="hero__role">{profile.role}</p>
        <p className="hero__headline">{profile.headline}</p>
        <p className="lede">{profile.heroIntro}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href={`mailto:${profile.email}`}>
            <Mail size={15} aria-hidden="true" />
            Email
          </a>
          <a
            className="btn btn--ghost"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={15} aria-hidden="true" />
            LinkedIn
          </a>
        </div>
        <ul className="meta">
          <li>
            <MapPin size={15} aria-hidden="true" />
            {profile.location}
          </li>
          <li>Open to {profile.preferredLocations.join(" and ")}</li>
        </ul>
      </div>
      <aside className="hero__panel" aria-label="Current focus">
        <p className="panel-kicker">In product development</p>
        <p className="hero__stat">100+</p>
        <p className="hero__stat-label">dynamic and scalable frontend components</p>
        <dl>
          <div>
            <dt>Role</dt>
            <dd>Frontend Developer</dd>
          </div>
          <div>
            <dt>Stack in use</dt>
            <dd>JavaScript, React.js, Ember.js</dd>
          </div>
          <div>
            <dt>Looking toward</dt>
            <dd>Frontend Engineer / React Engineer</dd>
          </div>
        </dl>
      </aside>
    </section>
  );
}
