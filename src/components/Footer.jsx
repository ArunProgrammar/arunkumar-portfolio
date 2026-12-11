import { profile } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        {profile.name} · {profile.role}
      </p>
      <p>Tenkasi · Open to Chennai and Bengaluru</p>
    </footer>
  );
}
