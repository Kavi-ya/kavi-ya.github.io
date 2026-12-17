'use client';

import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { EncryptionLockScene } from './three';
import { Panel, SectionHeader } from './ui/Console';
import { profile, socials } from '../data/portfolio';

// EmailJS configuration (public, client-side keys)
const SERVICE_ID = 'service_nm63n0n';
const TEMPLATE_ID = 'template_iiohxyi';
const PUBLIC_KEY = 'Kepv455SPYPiCZp4Y';

const generateAuthCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 16; i++) {
    if (i > 0 && i % 4 === 0) code += '-';
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

type State = { kind: '' | 'encrypting' | 'sending' | 'success' | 'error'; auth?: string };

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<State>({ kind: '' });
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setState({ kind: 'encrypting' });
    setProgress(0);

    // simulated encryption progress, then the real send
    let p = 0;
    const iv = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p < 100) return;
      clearInterval(iv);
      setState({ kind: 'sending' });

      const data = new FormData(form.current!);
      const authCode = generateAuthCode();
      const params = {
        from_name: data.get('from_name'),
        from_email: data.get('from_email'),
        subject: data.get('subject'),
        message: data.get('message'),
        timestamp: new Date().toISOString(),
        user: 'IT24102083',
        auth_code: authCode,
      };

      emailjs
        .send(SERVICE_ID, TEMPLATE_ID, params, PUBLIC_KEY)
        .then(() => {
          setState({ kind: 'success', auth: authCode });
          form.current?.reset();
          setTimeout(() => setState({ kind: '' }), 8000);
        })
        .catch((err) => {
          console.error('Email send error:', err);
          setState({ kind: 'error' });
          setTimeout(() => setState({ kind: '' }), 10000);
        });
    }, 50);
  };

  const busy = state.kind === 'encrypting' || state.kind === 'sending';

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeader index="06" title="Secure Channel" command="ssh -i ~/.ssh/recruiter kavindu@soc" description="Have a role, project or CTF team in mind? Open a channel." />

        <div className="contact-grid">
          <div className="contact-side">
            <Panel title="handshake.vis" status="ok" statusText="TLS 1.3" bodyClassName="lock-body" data-aos="fade-up">
              <EncryptionLockScene className="scene-lock" />
            </Panel>

            <Panel title="cat /etc/contact" status="info" statusText="PUBLIC" data-aos="fade-up" data-aos-delay="80">
              <ul className="contact-list">
                <li>
                  <i className="fas fa-envelope" />
                  <div>
                    <span className="mono-label">email</span>
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </div>
                  <button type="button" className="icon-btn small" onClick={copyEmail} aria-label="Copy email address">
                    <i className={copied ? 'fas fa-check' : 'far fa-copy'} />
                  </button>
                </li>
                <li>
                  <i className="fas fa-phone" />
                  <div>
                    <span className="mono-label">phone</span>
                    <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
                  </div>
                </li>
                <li>
                  <i className="fas fa-map-marker-alt" />
                  <div>
                    <span className="mono-label">location</span>
                    <span>{profile.location}</span>
                  </div>
                </li>
              </ul>
              <div className="social-row">
                {socials.map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}>
                    <i className={s.icon} />
                  </a>
                ))}
              </div>
              {copied && <p className="copied-note">✓ email copied to clipboard</p>}
            </Panel>
          </div>

          <Panel title="secure_message.sh" status={state.kind === 'error' ? 'crit' : 'ok'} statusText={state.kind === 'error' ? 'FAILED' : 'READY'} className="msg-panel" data-aos="fade-up" data-aos-delay="120">
            <form ref={form} onSubmit={sendEmail} className="term-form">
              <label>
                <span>
                  <b>$</b> identity
                </span>
                <input type="text" name="from_name" placeholder="Your name" required />
              </label>
              <label>
                <span>
                  <b>$</b> comm_channel
                </span>
                <input type="email" name="from_email" placeholder="you@domain.com" required />
              </label>
              <label>
                <span>
                  <b>$</b> subject
                </span>
                <input type="text" name="subject" placeholder="Message subject" required />
              </label>
              <label>
                <span>
                  <b>$</b> payload
                </span>
                <textarea name="message" rows={6} placeholder="Your secure message..." required />
              </label>

              {busy && (
                <div className="tx-status" aria-live="polite">
                  <div className="tx-bar">
                    <span style={{ width: `${progress}%` }} />
                  </div>
                  <p>{state.kind === 'encrypting' ? `encrypting payload… ${progress}%` : 'transmitting secure message…'}</p>
                </div>
              )}

              {state.kind === 'success' && (
                <div className="tx-result ok" aria-live="polite">
                  <i className="fas fa-check-circle" />
                  <div>
                    <strong>TRANSMISSION SUCCESSFUL</strong>
                    <p>Your message was delivered. Thanks, I&apos;ll get back to you soon.</p>
                    <code>AUTH-CODE: {state.auth}</code>
                  </div>
                </div>
              )}

              {state.kind === 'error' && (
                <div className="tx-result crit" aria-live="polite">
                  <i className="fas fa-exclamation-triangle" />
                  <div>
                    <strong>MAIL SERVICE UNAVAILABLE</strong>
                    <p>
                      Please email me directly at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                    </p>
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
                <i className="fas fa-lock" /> {busy ? 'transmitting…' : 'transmit --encrypted'}
              </button>
            </form>
          </Panel>
        </div>
      </div>
    </section>
  );
}
