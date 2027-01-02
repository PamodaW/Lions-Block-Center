import type { Metadata } from "next";
import { site } from "@/lib/site";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Careers",
  description: `Explore career opportunities at ${site.name}.`,
};

export default function CareersPage() {
  return (
    <>
      <section className="careers-hero">
        <div className="wrap">
          <p className="eyebrow"><T>Join our team</T></p>
          <h1><T>Build your career with us.</T></h1>
          <p className="lead">
            <T>We’re looking for people who take pride in making strong, reliable work. Explore our current opening below.</T>
          </p>
        </div>
      </section>

      <section className="careers-list block" aria-labelledby="careers-heading">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow"><T>Current opening</T></p>
              <h2 id="careers-heading"><T>Careers</T></h2>
            </div>
          </div>

          <article className="career-card">
            <div className="career-card-heading">
              <div>
                <p className="num">01 / <T>Open position</T></p>
                <h3><T>Welder</T></h3>
              </div>
              <span className="career-pay"><T>Daily payment</T></span>
            </div>
            <p className="career-description">
              <T>We’re hiring a welder to support our steel fabrication and construction work. If you’re interested, get in touch to discuss the role and your experience.</T>
            </p>
            <div className="career-details">
              <span><T>Pay schedule</T></span>
              <strong><T>Paid day to day</T></strong>
            </div>
            <div className="career-apply">
              <p><T>Interested in this position? Call or email us to apply.</T></p>
              <div className="career-actions">
                <a className="btn" href={`tel:${site.phone}`}><T>Call about this job →</T></a>
                <a className="btn ghost" href={`mailto:${site.email}?subject=${encodeURIComponent("Welder position application")}`}><T>Email your application →</T></a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
