import React from "react";

const ASCII_NAME = ` __  __
|  \\/  | __ _ _ __ ___ ___
| |\\/| |/ _\` | '__/ __/ _ \\
| |  | | (_| | | | (_| (_) |
|_| _|_|\\__,_|_|_ \\___\\___/       _
   / \\  (_) ___| |__ | |__   ___ | |_______ _ __
  / _ \\ | |/ __| '_ \\| '_ \\ / _ \\| |_  / _ \\ '__|
 / ___ \\| | (__| | | | | | | (_) | |/ /  __/ |
/_/   \\_\\_|\\___|_| |_|_| |_|\\___/|_/___\\___|_|   `;

function Hero() {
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
            <span className="terminal__prompt">user@portfolio:~$</span> whoami
          </div>

          <p className="hero__eyebrow">Hi, my name is</p>

          <div className="terminal__banner">
            <pre className="terminal__banner-ascii" aria-label="Marco Aichholzer">
              {ASCII_NAME}
            </pre>
            <div className="terminal__banner-subtitle">Software Developer</div>
          </div>

          <p className="hero__summary">
            Welcome to my portfolio — take a look around.
          </p>

          <div className="terminal__line terminal__line--prompt">
            <span className="terminal__prompt">user@portfolio:~$ </span>
            <span className="terminal__cursor" />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
