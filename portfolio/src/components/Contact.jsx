import React from "react";

const PUBLIC_URL = process.env.PUBLIC_URL;

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "@MarcoAiche",
    href: "https://github.com/MarcoAiche",
    image: `${PUBLIC_URL}/github.png`,
  },
  {
    label: "LinkedIn",
    handle: "in/marcoaichholzer",
    href: "https://www.linkedin.com/in/marcoaichholzer/",
    image: `${PUBLIC_URL}/linkedin.jpg`,
  },
  {
    label: "Instagram",
    handle: "@marco.aiche",
    href: "https://www.instagram.com/marco.aiche/",
    image: `${PUBLIC_URL}/instagram.jpg`,
  },
];

function Contact() {
  return (
    <section className="section contact">
      <h2 className="section__title">Get In Touch</h2>

      <div className="contact__cards">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.label}
            className="card elev-sm contact__card"
            href={link.href}
            target="_blank"
            rel="noreferrer"
          >
            <img
              className="contact__card-image"
              src={link.image}
              alt={link.label}
            />
            <span className="card-title">{link.label}</span>
            <span className="card-meta">{link.handle}</span>
          </a>
        ))}

        <a className="card elev-sm contact__card" href="mailto:marco@mail.aiche.dev">
          <span className="contact__card-image contact__card-image--icon">
            <i className="ph ph-envelope-simple" aria-hidden="true" />
          </span>
          <span className="card-title">Mail</span>
          <span className="card-meta">marco@mail.aiche.dev</span>
        </a>
      </div>
    </section>
  );
}

export default Contact;
