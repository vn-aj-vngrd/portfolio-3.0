import Image from "next/image";

import { ToolMark } from "@/components/ai/ToolMark";
import { Chip } from "@/components/ui/Chip";
import {
  certifications,
  featuredCertification as featured,
} from "@/content/certifications";

export function Certifications() {
  const credentials = certifications.filter((item) => !item.featured);

  return (
    <section
      className="section certifications-section"
      id="credentials"
      data-tour-stop="credentials"
      aria-labelledby="certifications-title"
    >
      <div className="section-heading section-heading-wide" data-reveal>
        <div className="section-index">
          <span>04</span>
          <span>Credentials</span>
        </div>
        <h2 id="certifications-title">Certification, education, and awards.</h2>
        <p>
          <Chip icon="check">Claude Certified Architect</Chip> by Anthropic. BS
          Information Technology, University of San Carlos, 2024, with{" "}
          <Chip icon="award">Hackfest finalist</Chip>,{" "}
          <Chip icon="grad">internship awards</Chip>, and{" "}
          <Chip icon="code">technical training</Chip>.
        </p>
      </div>

      <div className="credentials-layout">
        <article className="featured-credential" data-reveal>
          <div className="credential-brand">
            <ToolMark tool="claudeCode" size="sm" />
            <span>{featured.issuer}</span>
          </div>
          {featured.badge ? (
            <Image
              className="credential-badge"
              src={featured.badge}
              alt=""
              width={604}
              height={604}
              sizes="176px"
            />
          ) : null}
          <div className="credential-body">
            <p>{featured.kind}</p>
            <h3>{featured.title}</h3>
            <a
              href={featured.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Verify ${featured.title} on Credly`}
            >
              Verify on Credly ↗
            </a>
          </div>
        </article>

        <ol className="credential-list" data-reveal="list">
          {credentials.map((credential, index) => (
            <li key={credential.title}>
              <span className="credential-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p>{credential.kind}</p>
                <h3>{credential.title}</h3>
                <span>{credential.issuer}</span>
              </div>
              {credential.href ? (
                <a
                  href={credential.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${credential.title}`}
                >
                  View ↗
                </a>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
