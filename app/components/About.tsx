import { Panel, SectionHeader } from './ui/Console';
import { profile, socials } from '../data/portfolio';

export default function About() {
  const rows: [string, string][] = [
    ['name', profile.name],
    ['alias', profile.handle],
    ['location', profile.location],
    ['email', profile.email],
    ['education', 'BSc (Hons) IT – Cyber Security, SLIIT'],
    ['clearance', "Dean's List · S1 & S3"],
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader index="01" title="Analyst Profile" command="whoami --verbose" />

        <div className="about-grid">
          <Panel title="id_card.dat" status="ok" statusText="VERIFIED" className="id-card" data-aos="fade-up">
            <div className="id-photo">
              <img src={profile.avatar} alt={profile.name} loading="lazy" />
              <span className="id-scan" aria-hidden="true" />
            </div>
            <dl className="kv">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="social-row">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}>
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </Panel>

          <Panel title="briefing.md" status="info" statusText="README" className="briefing" data-aos="fade-up" data-aos-delay="100">
            <h3 className="briefing-title">
              Hi, I&apos;m <span className="accent">{profile.short}</span>.
            </h3>
            {profile.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <p className="mono-label">// focus areas</p>
            <ul className="chip-list">
              {profile.focus.map((f) => (
                <li key={f} className="chip">
                  {f}
                </li>
              ))}
            </ul>

            <a href={profile.cv} className="btn btn-primary" download>
              <i className="fas fa-file-download" /> Download full resume
            </a>
          </Panel>
        </div>
      </div>
    </section>
  );
}
