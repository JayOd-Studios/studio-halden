"use client";

import { TextHoverEffect } from "@/components/ui/text-hover-effect";

import { studio } from "../content.js";
import CopyEmail from "./CopyEmail.jsx";

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-email-block">
            <p className="kicker">
              <span className="kicker-line" aria-hidden="true" />
              <span>New work</span>
            </p>
            <div className="footer-email-row">
              <a className="footer-email" href={`mailto:${studio.email}`}>
                {studio.email}
              </a>
              <CopyEmail email={studio.email} />
            </div>
            <p className="footer-promise">
              We reply within a week, usually with two questions.
            </p>
          </div>

          <div className="footer-halden">
            <TextHoverEffect
              text="HALDEN"
              duration={0.4}
              className="footer-word"
            />
          </div>
        </div>

        <div className="footer-line">
          <div className="footer-addresses">
            {studio.addresses.map((address) => (
              <address className="footer-address" key={address.city}>
                <span className="footer-city">{address.city}</span>
                <span>{address.lines.join(", ")}</span>
                <span className="mono">{address.coords}</span>
                {address.phone ? (
                  <a
                    className="text-link"
                    href={`tel:${address.phone.replace(/\s/g, "")}`}
                  >
                    {address.phone}
                  </a>
                ) : (
                  <span className="flag">{address.phoneNote}</span>
                )}
              </address>
            ))}
          </div>

          <div className="footer-meta">
            <p>
              © 2026 Studio Halden. Sample template — fictional studio and
              projects.
            </p>
            <p>
              Photography: {studio.photoCredits}. Reference imagery, not built
              work. Coordinates are town coordinates.
            </p>
            <p>
              <a className="text-link" href="#top">
                Back to top
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
