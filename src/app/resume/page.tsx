import Link from "next/link";

import { Chip } from "@/components/ui/Chip";
import { PrintButton } from "@/components/ui/PrintButton";
import { aiWorkflow } from "@/content/ai-workflow";
import { profile } from "@/content/profile";
import { resume, resumeProducts } from "@/content/resume";
import { createPageMetadata, SITE_URL } from "@/lib/seo";
import {
  breadcrumbSchema,
  JsonLd,
  PERSON_ID,
  personSchema,
  WEBSITE_ID,
} from "@/lib/structured-data";

// The years of experience are computed from today's date, so re-render daily.
export const revalidate = 86400;

export const metadata = createPageMetadata({
  title: "Résumé: AI Engineer and Software Engineer",
  description:
    "Résumé for Van AJ Vanguardia, an AI engineer and full-stack software engineer building AI features, agents, ASP.NET Core backends in C#, and React frontends with TypeScript.",
  path: "/resume",
});
metadata.alternates = {
  canonical: "/resume",
  types: { "text/markdown": "/resume.md" },
};

const resumeGraph = [
  personSchema(),
  {
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/resume#profile-page`,
    url: `${SITE_URL}/resume`,
    name: `${profile.name} résumé`,
    description: resume.summary,
    inLanguage: "en-PH",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  },
  breadcrumbSchema("Résumé", "/resume"),
];

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export default function ResumePage() {
  return (
    <main id="main-content" className="resume-page">
      <JsonLd graph={resumeGraph} />
      <div className="resume-bar print-hidden">
        <div className="resume-controls">
          <Link className="page-back-link" href="/">
            <span aria-hidden="true">←</span> Back to portfolio
          </Link>
          <PrintButton />
        </div>
      </div>
      <article className="resume-sheet" data-reveal>
        <header>
          <h1>{profile.name}</h1>
          <p>{resume.title}</p>
          <address>
            <Chip icon="pin">{profile.location}</Chip>
            <Chip icon="mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </Chip>
            <Chip icon="globe" href={SITE_URL}>
              {displayUrl(SITE_URL)}
            </Chip>
            <Chip icon="github" href={profile.github}>
              {displayUrl(profile.github)}
            </Chip>
            <Chip icon="linkedin" href={profile.linkedin}>
              {displayUrl(profile.linkedin)}
            </Chip>
          </address>
        </header>

        <section>
          <h2>Summary</h2>
          <p>{resume.summary}</p>
        </section>

        <section>
          <h2>Professional Experience</h2>
          {resume.professional.map((item) => (
            <div className="resume-entry" key={item.company}>
              <div>
                <h3>{item.role}</h3>
                <p>{item.company}</p>
              </div>
              <p className="resume-period">{item.period}</p>
              {"resumeGroups" in item && item.resumeGroups ? (
                <div className="resume-groups">
                  {item.resumeGroups.map((group) => (
                    <div className="resume-group" key={group.client}>
                      <h4>
                        {group.client}
                        <span>{group.label}</span>
                      </h4>
                      <ul>
                        {group.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        <section className="resume-products">
          <h2>Personal Products</h2>
          {resumeProducts.map((project) => (
            <div className="resume-entry resume-product" key={project.slug}>
              <div>
                <h3>{project.name}</h3>
                <p className="resume-ownership">{project.role}</p>
              </div>
              <p>{project.description}</p>
              <p className="resume-stack">{project.stack.join(" · ")}</p>
              <p className="resume-product-links">
                {project.repository ? (
                  <a href={project.repository}>
                    Source: {displayUrl(project.repository)}
                  </a>
                ) : null}
                {project.liveUrl ? (
                  <a href={project.liveUrl}>
                    Live: {displayUrl(project.liveUrl)}
                  </a>
                ) : null}
              </p>
            </div>
          ))}
        </section>

        <section>
          <h2>Technical Skills</h2>
          <dl className="resume-skills">
            {resume.skills.map((skill) => (
              <div key={skill.label}>
                <dt>{skill.label}: </dt>
                <dd>{skill.detail}</dd>
              </div>
            ))}
            <div className="resume-workflow">
              <dt>AI workflow: </dt>
              <dd className="resume-product-links">
                <a href={`${SITE_URL}${aiWorkflow.path}`}>
                  {displayUrl(SITE_URL)}
                  {aiWorkflow.path}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section className="resume-internships">
          <h2>Internships</h2>
          {resume.internships.map((item) => (
            <div
              className="resume-entry resume-entry-compact"
              key={item.company}
            >
              <div>
                <h3>{item.role}</h3>
                <p>{item.company}</p>
              </div>
              <p className="resume-period">{item.period}</p>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-education">
          <h2>Education &amp; Certifications</h2>
          <p>
            <a href={resume.certification.href}>{resume.certification.title}</a>
            , {resume.certification.issuer},{" "}
            {resume.certification.kind.split(" · ")[1]}
          </p>
          <p>{profile.education}</p>
          <div className="resume-entry resume-entry-compact">
            <div>
              <h3>{resume.capstone.role}</h3>
              <p>Team capstone</p>
            </div>
            <p className="resume-period">{resume.capstone.period}</p>
            <ul>
              {resume.capstone.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </main>
  );
}
