import SectionRule from "./SectionRule.jsx";

export default function ContactSection() {
  return (
    <section className="contact" id="contact" aria-labelledby="contactTitle">
      <SectionRule />
      <div>
        <p className="eyebrow">04 — Contact</p>
        <h2 id="contactTitle">Tell us about the site.</h2>
        <p className="contact-lede">We reply within a week, usually with two questions and an honest answer about whether we are the right studio for it.</p>
        <a className="mail" href="mailto:studio@halden.studio">studio@halden.studio <span aria-hidden="true">↗</span></a>
      </div>

      <div className="contact-grid">
        <div>
          <p className="label">Oslo</p>
          <p>Bygdøy allé 12<br />0262 Oslo, Norway</p>
          <p className="meta">+47 22 44 18 30</p>
        </div>
        <div>
          <p className="label">Ålesund</p>
          <p>Keiser Wilhelms gate 6<br />6003 Ålesund, Norway</p>
          <p className="meta">By appointment</p>
        </div>
        <div>
          <p className="label">New work</p>
          <p>Residential, cultural and small public buildings.</p>
          <p className="meta">Six projects a year</p>
        </div>
      </div>
    </section>
  );
}
