import { Panel, SectionHeader } from './ui/Console';
import { badges } from '../data/portfolio';

export default function Badges() {
  return (
    <section id="badges" className="section badges">
      <div className="container">
        <SectionHeader index="05" title="Credentials" command="gpg --list-keys --verified" description="Certifications and achievements in cyber security." />

        <Panel title="tryhackme_profile.iframe" status="ok" statusText="SYNCED" className="thm-panel" data-aos="fade-up">
          <iframe
            src="https://tryhackme.com/api/v2/badges/public-profile?userPublicId=1332108"
            title="TryHackMe profile"
            scrolling="no"
            loading="lazy"
          />
        </Panel>

        <div className="cred-grid">
          {badges.map((b, i) => (
            <article key={b.title} className={`cred tone-${b.tone}`} data-aos="fade-up" data-aos-delay={i * 80}>
              <div className="cred-icon">
                <i className={b.icon} />
              </div>
              <div className="cred-meta">
                <span className="cred-issuer">{b.issuer}</span>
                <span className={`sev sev-${b.tone}`}>{b.tag}</span>
              </div>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
