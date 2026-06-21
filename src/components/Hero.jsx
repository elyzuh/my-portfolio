import { ArrowDown, Mail, MapPin } from "lucide-react";
import { profile } from "../data";
import "./Hero.css";
import GlitchText from "./TypewriterText";
import TypewriterText from "./TypewriterText";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__mesh" aria-hidden="true">
        <span className="blob blob--a" />
        <span className="blob blob--b" />
        <span className="blob blob--c" />
      </div>

      <div className="container hero__inner">
        <p className="frame-label">
          <span className="dot" style={{ background: "var(--violet)" }} />
          Welcome
        </p>

        <h1 className="hero__title">
          Katrina Ventura<span className="hero__title-accent">.</span>
        </h1>

        <p className="hero__role">
          <TypewriterText />
        </p>

        <div className="hero__divider" />

        <p className="hero__blurb">{profile.blurb}</p>

        <div className="hero__actions">
          <a className="btn btn--solid" href={`mailto:${profile.email}`}>
            <Mail size={16} strokeWidth={2} />
            Say hello
          </a>
          <a className="btn btn--ghost" href="#projects">
            View projects
            <ArrowDown size={15} strokeWidth={2} />
          </a>
        </div>

        <p className="hero__location">
          <MapPin size={14} strokeWidth={2} />
          {profile.location}
        </p>
      </div>
    </section>
  );
}
