import { ReactNode } from 'react';

type Status = 'ok' | 'warn' | 'crit' | 'info';

/** A SOC-style window: title bar with traffic lights, a file/command label and a status LED. */
export function Panel({
  title,
  status = 'ok',
  statusText,
  children,
  className = '',
  bodyClassName = '',
  ...rest
}: {
  title: string;
  status?: Status;
  statusText?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`panel ${className}`} {...rest}>
      <div className="panel-bar">
        <span className="panel-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="panel-title">{title}</span>
        <span className={`led led-${status}`}>{statusText ?? status.toUpperCase()}</span>
      </div>
      <div className={`panel-body ${bodyClassName}`}>{children}</div>
    </div>
  );
}

/** Section heading rendered as a numbered console module with a shell prompt. */
export function SectionHeader({ index, title, command, description }: { index: string; title: string; command: string; description?: string }) {
  return (
    <header className="section-head" data-aos="fade-up">
      <div className="section-kicker">
        <span className="section-index">{index}</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-prompt">
          <span className="prompt-user">kavindu@soc</span>:<span className="prompt-path">~</span>$ {command}
        </span>
      </div>
      <h2 className="section-heading">{title}</h2>
      {description && <p className="section-sub">{description}</p>}
    </header>
  );
}
