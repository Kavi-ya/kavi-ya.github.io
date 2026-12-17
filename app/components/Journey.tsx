import { NetworkGlobeScene } from './three';
import { SectionHeader } from './ui/Console';
import { journey } from '../data/portfolio';

const typeTone: Record<string, string> = { EDU: 'info', AWARD: 'warn', PROJECT: 'ok', CERT: 'cert' };

export default function Journey() {
  return (
    <section id="journey" className="section journey">
      <div className="scene-bg">
        <NetworkGlobeScene className="scene-sticky scene-journey" />
      </div>
      <div className="container">
        <SectionHeader
          index="02"
          title="Event Log"
          command="tail -f journey.log"
          description="My path in cyber security so far, logged as events."
        />

        <ol className="event-log">
          {journey.map((e, i) => (
            <li key={i} className="event" data-aos="fade-up" data-aos-delay={Math.min(i * 60, 300)}>
              <div className="event-rail" aria-hidden="true">
                <span className={`event-node tone-${typeTone[e.type]}`}>
                  <i className={e.icon} />
                </span>
              </div>
              <div className="event-card">
                <div className="event-meta">
                  <span className="event-id">EVT-{String(journey.length - i).padStart(3, '0')}</span>
                  <span className={`sev sev-${typeTone[e.type]}`}>{e.type}</span>
                  <time>{e.date}</time>
                </div>
                <h3>{e.title}</h3>
                {e.org && <p className="event-org">{e.org}</p>}
                {e.text && <p>{e.text}</p>}
                {e.items && (
                  <ul className="event-items">
                    {e.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
