import React from "react";
import { useLocation } from "react-router-dom";

const ASCII_404 = ` _  _    ___  _  _
| || |  / _ \\| || |
| || |_| | | | || |_
|__   _| |_| |__   _|
   |_|  \\___/   |_|  `;

function NotFound() {
  const location = useLocation();

  return (
    <header className="hero">
      <div className="terminal">
        <div className="terminal__titlebar">
          <div className="terminal__title">
            <i className="ph ph-terminal-window" aria-hidden="true" />
            <span>user@portfolio: ~/portfolio — Konsole</span>
          </div>
          <div className="terminal__controls">
            <span className="terminal__dot terminal__dot--gray" />
            <span className="terminal__dot terminal__dot--gray" />
            <span className="terminal__dot terminal__dot--accent" />
          </div>
        </div>

        <div className="terminal__body">
          <div className="terminal__line">
            <span className="terminal__prompt">user@portfolio:~$</span> cd {location.pathname}
          </div>
          <div className="terminal__error">
            -bash: cd: {location.pathname}: No such file or directory
          </div>

          <pre className="not-found__code" aria-label="404">
            {ASCII_404}
          </pre>

          <div className="terminal__line terminal__line--prompt">
            <span className="terminal__prompt">user@portfolio:~$ </span>
            <span className="terminal__cursor" />
          </div>
        </div>
      </div>
    </header>
  );
}

export default NotFound;
