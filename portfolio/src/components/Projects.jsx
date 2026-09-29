import React, { useState } from "react";
import Lightbox from "./Lightbox";

const PUBLIC_URL = process.env.PUBLIC_URL;

const PROJECTS = [
  {
    title: "MenuMate",
    tagline: "Canteen ordering & menu-planning system for HTL Villach",
    link: "https://github.com/MarcoAiche/MenuMate",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Docker",
      "Kubernetes",
      "Azure AD",
    ],
    images: [
      { src: `${PUBLIC_URL}/projects/menumate-1.png`, alt: "MenuMate weekly menu plan view" },
      { src: `${PUBLIC_URL}/projects/menumate-2.png`, alt: "MenuMate dashboard with prep list, feedback ratings, and menu-plan timeline" },
      { src: `${PUBLIC_URL}/projects/menumate-3.png`, alt: "MenuMate statistics view with a waste/pickup chart" },
      { src: `${PUBLIC_URL}/projects/menumate-4.png`, alt: "MenuMate dish management with allergen tags" },
      { src: `${PUBLIC_URL}/projects/menumate-5.png`, alt: "MenuMate student ordering view for the week" },
      { src: `${PUBLIC_URL}/projects/menumate-6.png`, alt: "MenuMate admin menu-plan editor" },
    ],
    description:
      "A canteen ordering and menu-planning system built for HTL Villach, letting students and staff browse the weekly menu, place orders, and manage feedback and events.",
    technical: [
      "Node.js/Express backend with MongoDB via Mongoose, split into per-domain modules (dishes, menuplans, orders, feedbacks, events, daysOff, friendlists, preparations), each with its own router, schema, and model.",
      "Authentication via Azure AD (Entra ID) - JWT bearer tokens validated against the tenant's JWKS endpoint using jwks-rsa, with role claims (admin vs. student) gating which routes and screens the frontend exposes - dish/menu-plan management, prep and waste statistics, and settings are admin-only.",
      "Scheduled jobs with node-cron plus a WebUntis integration for pulling timetable data automatically.",
      "React frontend using MSAL for Azure AD login, React-Bootstrap and MUI for UI, Chart.js/Highcharts for statistics, and a QR-code kiosk display mode.",
      "Backend test suite in Mocha/Supertest with c8 coverage reporting and a CI-friendly JUnit reporter.",
      "Containerized with Docker for local development (docker-compose spins up MongoDB) and deployed to Kubernetes in production, with manifests for an nginx ingress, the app deployment, and a one-off demo-data seeding job.",
    ],
  },
  {
    title: "Doorbell",
    tagline: "Raspberry Pi smart doorbell with face recognition",
    link: "https://github.com/MarcoAiche/Doorbell",
    tags: [
      "Python",
      "Raspberry Pi",
      "face_recognition / dlib",
      "gpiozero",
      "Telegram Bot API",
      "GPIO / Relay Control",
    ],
    images: [
      { src: `${PUBLIC_URL}/projects/doorbell-architecture.png`, alt: "Doorbell system architecture diagram" },
      { src: `${PUBLIC_URL}/projects/doorbell-hardware.png`, alt: "Doorbell circuit schematic and breadboard build" },
      { src: `${PUBLIC_URL}/projects/doorbell-facerecognition.png`, alt: "Face recognition and Telegram bot code" },
      { src: `${PUBLIC_URL}/projects/doorbell-enclosure.png`, alt: "3D-printed enclosure design for the doorbell" },
    ],
    description:
      "A smart doorbell built on a Raspberry Pi that recognizes registered visitors' faces and lets the homeowner decide remotely, over Telegram, whether to let them in. Built with a team of 3 over four sprints.",
    technical: [
      "Hardware: Raspberry Pi 3 with a Pi Camera, a physical push-button, a tonal buzzer, a relay module wired to the door lock, and status LEDs - first prototyped on a breadboard from a Fritzing schematic, later moved into a custom enclosure modeled in Fusion 360 and 3D-printed.",
      "Button press triggers gpiozero to sound the buzzer and capture a photo; the image is run through face_recognition (dlib-based) against encodings of known people generated ahead of time by a training script and cached in a pickle file for fast comparisons.",
      "Every capture is sent to a Telegram bot (pyTelegramBotAPI) with the photo. A recognized face opens the door automatically via a GPIO-driven relay; an unrecognized face gets inline \"Open Door\" / \"Ignore\" buttons so the homeowner makes the call from their phone.",
      "Full architecture, activity, component, class, and network diagrams were produced across the sprints to design the system before building it.",
    ],
  },
  {
    title: "Book of HTL",
    tagline: "Programming-themed slot machine web app",
    link: "https://github.com/MarcoAiche/Book-of-HTL",
    tags: ["React", "Node.js", "Express", "MongoDB", "Mongoose", "Azure AD"],
    images: [
      { src: `${PUBLIC_URL}/projects/bookofhtl-1.png`, alt: "Book of HTL idle reels before login" },
      { src: `${PUBLIC_URL}/projects/bookofhtl-2.png`, alt: "Book of HTL logged in and ready to spin" },
      { src: `${PUBLIC_URL}/projects/bookofhtl-3.png`, alt: "Book of HTL reels mid-spin" },
      { src: `${PUBLIC_URL}/projects/bookofhtl-4.png`, alt: "Book of HTL spin result with updated balance and jackpot" },
      { src: `${PUBLIC_URL}/projects/bookofhtl-5.png`, alt: "Book of HTL technical architecture overview" },
    ],
    description:
      "A browser-based slot machine themed around HTL Villach's Computer Science department, where the reel symbols are programming language and tool logos. Built as a group project of 4.",
    technical: [
      "Node.js/Express REST API with MongoDB via Mongoose persisting user balances and spin history; CORS-enabled and gated by Azure AD JWT validation (jwks-rsa) so gameplay requires a signed-in session.",
      "Spin outcomes and payouts are computed server-side, not trusted to the client, keeping the balance authoritative in the database.",
      "React frontend with MSAL-based Azure AD login, custom reel/spin animations, adjustable bet size, auto-spin and turbo modes, and a live balance/jackpot display.",
      "Graceful shutdown handling via @godaddy/terminus and a health-checks endpoint; backend tested with Mocha.",
      "Same Docker-friendly local setup as MenuMate (a throwaway MongoDB container for development).",
    ],
  },
  {
    title: "Homelab",
    tagline: "Self-hosted home server for media, monitoring, and automation",
    link: null,
    tags: [
      "Docker",
      "Portainer",
      "Raspberry Pi",
      "Pi-Hole",
      "Grafana",
      "Prometheus",
      "ZeroTier",
      "Jellyfin",
      "n8n",
      "rclone",
    ],
    images: [
      { src: `${PUBLIC_URL}/projects/homelab-1.png`, alt: "Homelab network architecture diagram" },
      { src: `${PUBLIC_URL}/projects/homelab-2.png`, alt: "Glance dashboard home view with calendar, weather, and news widgets" },
      { src: `${PUBLIC_URL}/projects/homelab-3.png`, alt: "Glance services view showing live health checks for every service" },
      { src: `${PUBLIC_URL}/projects/homelab-4.png`, alt: "Server monitoring graphs for CPU, memory, and temperature" },
    ],
    description:
      "A home server setup running around 20 self-hosted services across two Raspberry Pi 4Bs, managed through Docker and reachable remotely over a ZeroTier mesh VPN - no port-forwarding required.",
    technical: [
      "Two Raspberry Pi 4Bs on the home network: ASRPI hosts the bulk of the stack, while TVPi acts as a dedicated Jellyfin client hooked up to the TV.",
      "Around 20 containerized services managed through Docker/Portainer on ASRPI, including Pi-Hole (network-wide DNS/ad-blocking), Nginx Proxy (reverse proxy), Jellyfin (media server), Grafana + Prometheus + node-exporter (metrics), Observium (network monitoring), n8n (automation), Ollama + Open WebUI (locally hosted LLM), Code-Server (browser-based VS Code), File Browser, IT-Tools, ConvertX, MeTube, and Stirling PDF.",
      "Glance as a single status dashboard, showing live health checks and response times across network, server, media, tools, and automation services at a glance.",
      "An external drive attached to ASRPI and shared over the network for bulk/media storage.",
      "Nightly off-site backups: a cron job runs a shell script every night at 2 AM that syncs the external drive to Proton Drive with rclone, category by category, rate-limited to avoid saturating the connection. Each stage - and the run as a whole - reports success or failure to a Telegram bot, so backup health is visible without SSHing in.",
      "Remote access via ZeroTier, meshing my phone into the home network from anywhere without exposing any ports to the internet.",
      "Network path: ISP router → switch/extender → PC, ASRPI, and TVPi on the LAN.",
    ],
  },
];

function Projects() {
  const [activeProject, setActiveProject] = useState(null);
  const [activeImage, setActiveImage] = useState(null);

  const openLightbox = (projectIndex, imageIndex) => {
    setActiveProject(projectIndex);
    setActiveImage(imageIndex);
  };

  const closeLightbox = () => {
    setActiveProject(null);
    setActiveImage(null);
  };

  const step = (delta) => {
    const images = PROJECTS[activeProject].images;
    setActiveImage((i) => (i + delta + images.length) % images.length);
  };

  return (
    <section className="section projects">
      <h2 className="section__title">Projects</h2>

      <div className="projects__list">
        {PROJECTS.map((project, projectIndex) => (
          <article className="project card elev-sm" key={project.title}>
            <div className="project__header">
              <div>
                <h3>{project.title}</h3>
                <p className="project__tagline">{project.tagline}</p>
              </div>
              {project.link && (
                <a
                  className="btn btn-primary project__link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="ph ph-github-logo" aria-hidden="true" />
                  <span>View on GitHub</span>
                </a>
              )}
            </div>

            {project.images.length > 0 && (
              <div className="project__gallery">
                {project.images.map((image, imageIndex) => (
                  <button
                    type="button"
                    key={image.src}
                    className="project__thumb"
                    onClick={() => openLightbox(projectIndex, imageIndex)}
                  >
                    <img src={image.src} alt={image.alt} loading="lazy" />
                  </button>
                ))}
              </div>
            )}

            <p className="project__description">{project.description}</p>

            {project.technical.length > 0 && (
              <div className="project__technical">
                <h6>Technical Details</h6>
                <ul>
                  {project.technical.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.tags.length > 0 && (
              <p className="project__stack">
                <span className="project__stack-label">Stack:</span>{" "}
                {project.tags.join(" / ")}
              </p>
            )}
          </article>
        ))}
      </div>

      {activeProject !== null && (
        <Lightbox
          images={PROJECTS[activeProject].images}
          index={activeImage}
          onClose={closeLightbox}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      )}
    </section>
  );
}

export default Projects;
