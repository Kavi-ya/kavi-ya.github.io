'use client';

import { useEffect, useState } from 'react';
import QRCode from 'react-qr-code';
import { Shield } from 'lucide-react';
import { navLinks, profile, socials } from '../data/portfolio';

export default function Footer() {
  const [clock, setClock] = useState('');
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const tick = () => {
      setClock(new Date().toLocaleString('en-GB', { hour12: false }).replace(',', ''));
      setUptime(Math.floor((Date.now() - start) / 1000));
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  const up = `${String(Math.floor(uptime / 60)).padStart(2, '0')}:${String(uptime % 60).padStart(2, '0')}`;

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#home" className="brand">
            <Shield className="brand-icon" strokeWidth={2.2} />
            <span className="brand-text">
              kavindu<span className="brand-at">@</span>soc
            </span>
          </a>
          <p>Cyber security undergraduate focused on penetration testing, secure development and threat analysis.</p>
          <div className="social-row">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}>
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mono-label">// navigation</p>
          <ul className="footer-links">
            {navLinks.map((l, i) => (
              <li key={l.name}>
                <a href={l.href}>
                  <span className="tab-no">0{i + 1}</span> {l.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mono-label">// system</p>
          <dl className="kv compact">
            <div>
              <dt>status</dt>
              <dd className="ok">
                <span className="led-dot" /> online
              </dd>
            </div>
            <div>
              <dt>local time</dt>
              <dd suppressHydrationWarning>{clock || '—'}</dd>
            </div>
            <div>
              <dt>session</dt>
              <dd suppressHydrationWarning>{up}</dd>
            </div>
            <div>
              <dt>contact</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="footer-qr">
          <p className="mono-label">// hint</p>
          <div className="qr-box">
            <QRCode value="The key is hidden where the journey begins..." size={104} level="H" />
          </div>
          <p className="qr-note">Small hint for you…</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span className="mono">built by kavindu · next.js + three.js</span>
      </div>
    </footer>
  );
}
