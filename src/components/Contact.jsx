import { Mail, Linkedin, MapPin } from "lucide-react";
import { LINKEDIN_URL, profile } from "../data/site.js";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="section__head">
        <p className="eyebrow">Contact</p>
        <h2>Open to product engineering roles.</h2>
        <p className="section__intro">
          I am based in {profile.location} and open to opportunities in{" "}
          {profile.preferredLocations.join(" and ")}.
        </p>
      </div>
      <div className="contact">
        <a className="btn btn--primary" href={`mailto:${profile.email}`}>
          <Mail size={15} aria-hidden="true" />
          {profile.email}
        </a>
        <a className="btn btn--ghost" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
          <Linkedin size={15} aria-hidden="true" />
          LinkedIn
        </a>
        <p className="contact__places">
          <MapPin size={15} aria-hidden="true" />
          Preferred locations: {profile.preferredLocations.join(" · ")}
        </p>
      </div>
    </section>
  );
}
