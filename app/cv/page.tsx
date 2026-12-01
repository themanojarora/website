import type { Metadata } from "next"
import { certifications, education, languages, profile, projects, recognition, roles, skills } from "@/lib/profile"

/**
 * Print-ready CV built from lib/profile.ts.
 * Regenerate the PDF with:  pnpm cv:pdf   (needs `pnpm dev` running) — see scripts/cv-pdf.mjs
 */
export const metadata: Metadata = {
  title: "CV · Manoj Arora",
  robots: { index: false },
}

const summary =
  "Securities regulator and data & AI practitioner with 8+ years across banking and capital-markets regulation. Assistant General Manager at the Securities and Exchange Board of India (SEBI), currently on secondment to the IOSCO General Secretariat in Madrid as Policy Advisor & Data Analyst. At SEBI, built and deployed LLM, data-pipeline and automation systems for regulatory supervision, and contributed to policy across primary markets, REITs, InvITs and green debt. Speaker on generative AI in financial supervision at the IOSCO APRC Plenary (2025); winner of SEBI's inaugural Codeathon (2024)."

const cvProjects = ["ipo-review", "offsite-supervision", "text-to-sql", "video-fraud", "brsr", "takeover-automation"]

export default function CvPage() {
  return (
    <div className="cv">
      <style>{css}</style>
      <main className="sheet">
        <header className="head">
          <div>
            <h1>{profile.name}</h1>
            <p className="role">
              {profile.role}, IOSCO · Assistant General Manager, SEBI (on secondment)
            </p>
          </div>
          <p className="contact">
            {profile.location}
            <br />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <br />
            <a href="https://themanojarora.com">themanojarora.com</a> ·{" "}
            <a href={profile.linkedin}>linkedin.com/in/themanojarora</a>
          </p>
        </header>

        <Section title="Profile">
          <p>{summary}</p>
        </Section>

        <Section title="Experience">
          {roles.map((r) => (
            <div key={r.id} className="role-block">
              <div className="row">
                <p>
                  <strong>{r.title}</strong> · {r.org} ({r.orgShort})
                </p>
                <p className="muted nowrap">
                  {r.start} – {r.end} · {r.location}
                </p>
              </div>
              {r.unit && <p className="muted small">{r.unit}{r.status ? ` · ${r.status}` : ""}</p>}
              {r.id === "iosco" ? (
                <ul>
                  <li>{r.summary.replace("I am on", "On")}</li>
                </ul>
              ) : (
                <ul>
                  {r.groups.flatMap((g) => g.points).slice(0, r.id === "sebi" ? 8 : 3).map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Section>

        <Section title="Selected systems">
          <ul>
            {cvProjects
              .map((id) => projects.find((p) => p.id === id)!)
              .map((p) => (
                <li key={p.id}>
                  <strong>{p.title}.</strong> {p.summary} {p.outcome}
                </li>
              ))}
          </ul>
        </Section>

        <Section title="Speaking & recognition">
          <ul>
            {recognition.map((r) => (
              <li key={r.title}>
                <strong>{r.kind}</strong>, {r.title} ({r.place}, {r.date})
              </li>
            ))}
          </ul>
        </Section>

        <div className="two">
          <Section title="Education">
            {education.map((e) => (
              <p key={e.degree} className="edu">
                <strong>{e.degree}</strong>
                {e.note ? `, ${e.note}` : ""}
                <br />
                <span className="muted">
                  {e.school} · {e.period}
                </span>
              </p>
            ))}
          </Section>
          <Section title="Languages">
            <p>{languages.map((l) => `${l.name} (${l.label.toLowerCase()})`).join(" · ")}</p>
          </Section>
        </div>

        <Section title="Certifications">
          {certifications.map((g) => (
            <p key={g.group} className="small">
              <strong>{g.group}:</strong> {g.items.map((c) => `${c.name} (${c.issuer}${"year" in c && c.year ? `, ${c.year}` : ""})`).join("; ")}
            </p>
          ))}
        </Section>

        <Section title="Skills">
          {skills.map((g) => (
            <p key={g.group} className="small">
              <strong>{g.group}:</strong> {g.items.join(", ")}
            </p>
          ))}
        </Section>
      </main>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="sec">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

const css = `
@page { size: A4; margin: 14mm 15mm; }
.cv { background: #f4f4f5; color: #18181b; min-height: 100vh; padding: 32px 0; font-family: var(--font-geist-sans), system-ui, sans-serif; }
.cv .sheet { background: #fff; width: 210mm; margin: 0 auto; padding: 14mm 15mm; box-shadow: 0 10px 40px -20px rgba(0,0,0,.3); font-size: 9.2pt; line-height: 1.4; }
.cv a { color: inherit; text-decoration: none; }
.cv .head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; border-bottom: 2px solid #18181b; padding-bottom: 10px; }
.cv h1 { font-size: 22pt; font-weight: 700; letter-spacing: -0.02em; line-height: 1; }
.cv .role { margin-top: 6px; font-size: 10.5pt; color: #2c4fd6; font-weight: 500; }
.cv .contact { text-align: right; font-size: 8.8pt; color: #52525b; line-height: 1.5; }
.cv .sec { margin-top: 10px; }
.cv h2 { font-family: var(--font-geist-mono), monospace; font-size: 8pt; letter-spacing: .14em; text-transform: uppercase; color: #2c4fd6; border-bottom: 1px solid #e4e4e7; padding-bottom: 3px; margin-bottom: 6px; }
.cv .role-block { margin-top: 7px; break-inside: avoid; }
.cv .row { display: flex; justify-content: space-between; gap: 12px; }
.cv .muted { color: #71717a; }
.cv .small { font-size: 8.8pt; }
.cv .nowrap { white-space: nowrap; }
.cv ul { margin-top: 3px; padding-left: 14px; list-style: disc; }
.cv li { margin-top: 2px; }
.cv li::marker { color: #a1a1aa; }
.cv p + p { margin-top: 3px; }
.cv .edu + .edu { margin-top: 5px; }
.cv .two { display: grid; grid-template-columns: 1.6fr 1fr; gap: 20px; }
@media print {
  html, body { background: #fff !important; }
  .cv { background: #fff; padding: 0; min-height: 0; }
  .cv .sheet { width: auto; margin: 0; padding: 0; box-shadow: none; }
}
`
