import React from "react";

const WORK_EXPERIENCE = [
  {
    role: "Compulsory Military Service - Guard Soldier",
    company: "Austrian Armed Forces, Klagenfurt / Villach",
    period: "Sep 2024 - Mar 2025",
    description:
      "Trained and served as a guard soldier / guard duty at the Lutschounig barracks.",
  },
  {
    role: "IT Intern",
    company: "consultnetwork, Klagenfurt",
    period: "Jul 2023 - Aug 2023",
    description:
      "Started with SQL Server fundamentals - T-SQL sales reporting and stored procedures - and hierarchy/data modeling exercises in Tagetik. Went on to build Power BI reports (a parent-child model and a dashboard using Inforiver) backed by SQL views and stored procedures, and installed and configured the Power ON on-premises gateway (IIS, SSL certificate, SQL/SSAS connection). Documented progress in weekly reports and closed out the internship with interim, final, and startup presentations.",
  },
  {
    role: "IT Intern",
    company: "Strabag IT, Spittal / Villach",
    period: "Aug 2022",
    description:
      "Administered and maintained Jira and Confluence, and monitored and analyzed system data using Grafana.",
  },
];

const EDUCATION = [
  {
    role: "Graz University of Technology (TU Graz)",
    company: "Informatics and Computer Engineering",
    period: "2025 - 2026 (Not Completed)",
    description:
      "Interdisciplinary studies covering software development, electrical engineering, mathematics, and embedded systems. Left after one year to focus on hands-on work.",
  },
  {
    role: "HTL Villach",
    company: "Computer Science Department",
    period: "2019 - 2024",
    description: "Graduated with Matura (Reifeprüfung) in 2024.",
    sub: {
      title: "Diploma Thesis - Power BI Custom Visuals – Vergleichsstudie",
      meta: "consultnetwork · 2023 - 2024",
      description:
        "Evaluated Power BI custom visuals - Graphomate, Inforiver, and Power ON - as replacements for consultnetwork's existing \"Truechart\" visual, focusing on IBCS-standard compliance and database writeback capability, to identify the best fit for user-friendly, standards-compliant reporting on on-premise data.",
    },
  },
];

function TimelineGroup({ title, items }) {
  return (
    <div className="experience__group">
      <h6 className="experience__group-title">{title}</h6>
      <div className="experience__timeline">
        {items.map((item, index) => (
          <div className="experience__item" key={index}>
            <div className="experience__marker" />
            <div className="experience__content">
              <h4>{item.role}</h4>
              <p className="experience__meta">
                {item.company} &middot; {item.period}
              </p>
              <p className="experience__description">{item.description}</p>
              {item.sub && (
                <div className="experience__sub">
                  <h5>{item.sub.title}</h5>
                  <p className="experience__meta">{item.sub.meta}</p>
                  <p className="experience__description">{item.sub.description}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Experience() {
  return (
    <section className="section experience">
      <h2 className="section__title">Experience</h2>
      <TimelineGroup title="Work" items={WORK_EXPERIENCE} />
      <TimelineGroup title="Education" items={EDUCATION} />
    </section>
  );
}

export default Experience;
