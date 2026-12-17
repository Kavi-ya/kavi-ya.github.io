'use client';

import { useState } from 'react';
import { SectionHeader } from './ui/Console';
import { projects, ProjectCategory } from '../data/portfolio';

const filters: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'all' },
  { id: 'security', label: 'security' },
  { id: 'tools', label: 'tools' },
  { id: 'web', label: 'web-apps' },
];

const catIcon: Record<ProjectCategory, string> = {
  security: 'fas fa-shield-alt',
  tools: 'fas fa-toolbox',
  web: 'fas fa-globe',
};

export default function Projects() {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeader
          index="04"
          title="Case Files"
          command="ls -la ~/projects"
          description="Security tools, research and apps I've built. Every case links to its source on GitHub."
        />

        <div className="filter-bar" role="tablist" aria-label="Filter projects" data-aos="fade-up">
          {filters.map((f) => {
            const count = f.id === 'all' ? projects.length : projects.filter((p) => p.category === f.id).length;
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                className={`filter ${filter === f.id ? 'is-active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                --{f.label} <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="case-grid">
          {list.map((p) => {
            const n = projects.indexOf(p) + 1;
            return (
              <article key={p.title} className={`case ${p.featured ? 'case-featured' : ''}`}>
                <div className="case-top">
                  <span className="case-id">CASE-{String(n).padStart(3, '0')}</span>
                  <span className="case-cat">
                    <i className={catIcon[p.category]} /> {p.category}
                  </span>
                </div>
                <h3>
                  {p.title}
                  {p.featured && <span className="sev sev-ok">FEATURED</span>}
                </h3>
                <p>{p.text}</p>
                <ul className="chip-list small">
                  {p.tech.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                <a className="case-link" href={p.repo} target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-github" /> view source <span aria-hidden="true">→</span>
                </a>
              </article>
            );
          })}
        </div>

        <div className="more-link">
          <a className="btn btn-ghost" href="https://github.com/Kavi-ya?tab=repositories" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github" /> git log --all · more on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
