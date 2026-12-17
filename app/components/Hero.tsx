'use client';

import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { CyberCoreScene } from './three';
import { Panel } from './ui/Console';
import { profile } from '../data/portfolio';

const bootLines = [
  { tag: 'OK', text: 'mounting /dev/portfolio' },
  { tag: 'OK', text: 'loading threat-intel feeds' },
  { tag: 'OK', text: 'firewall policy audit: passed' },
  { tag: 'INFO', text: `analyst session: ${profile.handle}` },
];

const ticker = [
  '[INFO] ids: signature set updated',
  '[OK] tls handshake verified · ecdhe-rsa-aes256-gcm',
  '[WARN] port scan detected from 203.0.113.42 · blocked',
  '[OK] ctf flag captured · bashaway{runner_up}',
  '[INFO] siem: 0 critical alerts in the last 24h',
  "[OK] dean's list · semester 1 & 3",
  '[INFO] honeypot: 12 new sessions logged',
  '[OK] rampart: fortigate syslog stream healthy',
];

export default function Hero() {
  const typedEl = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: 'ease-out-cubic' });
    const typed = new Typed(typedEl.current!, {
      strings: profile.roles,
      typeSpeed: 45,
      backSpeed: 25,
      backDelay: 1800,
      loop: true,
    });
    return () => typed.destroy();
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <ul className="boot-log" aria-hidden="true">
            {bootLines.map((l, i) => (
              <li key={i} style={{ animationDelay: `${i * 0.18}s` }}>
                <span className={`boot-tag tag-${l.tag.toLowerCase()}`}>[{l.tag}]</span> {l.text}
              </li>
            ))}
          </ul>

          <p className="hero-hello">Hi, I&apos;m</p>
          <h1 className="hero-name">
            Kavindu <span className="accent">Sahan Silva</span>
          </h1>
          <p className="hero-role">
            <span className="prompt-sym">&gt;</span> <span ref={typedEl} />
          </p>
          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-actions">
            <a href={profile.cv} className="btn btn-primary" download>
              <i className="fas fa-download" /> ./download_cv.sh
            </a>
            <a href="#contact" className="btn btn-ghost">
              <i className="fas fa-terminal" /> contact --secure
            </a>
          </div>

          <dl className="hero-facts">
            <div>
              <dt>role</dt>
              <dd>Cyber Security @ SLIIT</dd>
            </div>
            <div>
              <dt>location</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>status</dt>
              <dd className="ok">
                <span className="led-dot" /> online
              </dd>
            </div>
          </dl>
        </div>

        <Panel title="threat_core.live" status="ok" statusText="LIVE" className="hero-visual" bodyClassName="hero-visual-body">
          <CyberCoreScene />
          <div className="hud hud-tl">
            NODE&nbsp;CLUSTER
            <br />
            <b>SECURE</b>
          </div>
          <div className="hud hud-br">
            ENCRYPTION
            <br />
            <b>AES-256</b>
          </div>
          <div className="scanline" aria-hidden="true" />
        </Panel>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className={t.startsWith('[WARN]') ? 'warn' : t.startsWith('[OK]') ? 'ok' : ''}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
