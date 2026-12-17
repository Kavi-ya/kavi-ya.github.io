import { DataTunnelScene } from './three';
import { Panel, SectionHeader } from './ui/Console';
import { skillGroups } from '../data/portfolio';

const SEGMENTS = 20;

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <DataTunnelScene className="scene-bg scene-skills" />
      <div className="container">
        <SectionHeader index="03" title="Capability Matrix" command="nmap -sV --script=skills localhost" />

        <div className="skills-grid">
          {skillGroups.map((g, gi) => (
            <Panel
              key={g.id}
              title={`${g.id.toLowerCase()}_stack.cfg`}
              status="ok"
              statusText={`${g.skills.length} LOADED`}
              data-aos="fade-up"
              data-aos-delay={gi * 80}
            >
              <h3 className="skill-group-title">
                <i className={g.icon} /> {g.title}
              </h3>
              <ul className="meters">
                {g.skills.map((s) => {
                  const on = Math.round((s.level / 100) * SEGMENTS);
                  return (
                    <li key={s.name} className="meter">
                      <div className="meter-head">
                        <span>
                          <i className={s.icon} /> {s.name}
                        </span>
                        <span className="meter-val">{s.level}%</span>
                      </div>
                      <div className="meter-bar" role="img" aria-label={`${s.name} ${s.level} percent`}>
                        {Array.from({ length: SEGMENTS }).map((_, i) => (
                          <span key={i} className={i < on ? 'on' : ''} style={{ transitionDelay: `${i * 25}ms` }} />
                        ))}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Panel>
          ))}
        </div>
      </div>
    </section>
  );
}
