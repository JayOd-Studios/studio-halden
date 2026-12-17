"use client";

import { studio } from "../content.js";
import Kicker from "./Kicker.jsx";
import SectionHeading from "./SectionHeading.jsx";
import CopyEmail from "./CopyEmail.jsx";
import EnquiryForm from "./EnquiryForm.jsx";

export default function ContactSection() {
  return (
    <section
      className="section contact-section"
      id="contact"
      aria-labelledby="contactTitle"
    >
      <div className="section-head">
        <Kicker>04 — Contact</Kicker>
        <SectionHeading id="contactTitle" text="Tell us what you are building." />
      </div>

      <div className="contact-grid">
        <div className="contact-details">
          <p className="contact-prompt">
            One address for new work, questions and studio visits.
          </p>

          <div className="contact-email-row">
            <a className="contact-email" href={`mailto:${studio.email}`}>
              {studio.email}
            </a>
            <CopyEmail email={studio.email} />
          </div>

          <p className="contact-promise">
            We reply within a week, usually with two questions.
          </p>

          <div className="contact-addresses">
            {studio.addresses.map((address) => (
              <address className="contact-address" key={address.city}>
                <h3 className="address-city">{address.city}</h3>
                {address.lines.map((line) => (
                  <span className="address-line" key={line}>
                    {line}
                  </span>
                ))}
                {address.phone ? (
                  <a
                    className="contact-phone"
                    href={`tel:${address.phone.replace(/\s/g, "")}`}
                  >
                    {address.phone}
                  </a>
                ) : (
                  <span className="contact-phone flag">
                    {address.phoneNote}
                  </span>
                )}
              </address>
            ))}
          </div>
        </div>

        <div className="contact-form-col">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
