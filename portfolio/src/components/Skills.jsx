import React from "react";

const SCHOOL = "School";
const PERSONAL = "Personal Projects";
const WORK_CONSULTNETWORK = "Work - consultnetwork";
const WORK_STRABAG = "Work - Strabag IT";

const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    items: [
      { name: "C#", where: [SCHOOL] },
      { name: "Java", where: [SCHOOL] },
      { name: "Python", where: [SCHOOL] },
      { name: "C/C++", where: [SCHOOL] },
      { name: "JavaScript", where: [SCHOOL, PERSONAL] },
      { name: "Kotlin", where: [SCHOOL] },
      { name: "Bash / Shell Scripting", where: [PERSONAL] },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React", where: [SCHOOL, PERSONAL] },
      { name: "React Router", where: [PERSONAL] },
      { name: "HTML/CSS", where: [SCHOOL, PERSONAL] },
      { name: "Bootstrap", where: [SCHOOL] },
      { name: "Material UI (MUI)", where: [SCHOOL] },
      { name: "Chart.js / Highcharts", where: [SCHOOL] },
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      { name: ".NET", where: [SCHOOL] },
      { name: "Node.js", where: [SCHOOL] },
      { name: "Express", where: [SCHOOL] },
      { name: "REST APIs", where: [SCHOOL] },
      { name: "JWT Authentication", where: [SCHOOL] },
      { name: "Azure AD / Entra ID (MSAL)", where: [SCHOOL] },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "MongoDB", where: [SCHOOL] },
      { name: "Mongoose", where: [SCHOOL] },
      { name: "Microsoft SQL Server", where: [WORK_CONSULTNETWORK, SCHOOL] },
    ],
  },
  {
    title: "DevOps & Infrastructure",
    items: [
      { name: "Docker", where: [SCHOOL, PERSONAL] },
      { name: "Kubernetes", where: [SCHOOL] },
      { name: "Portainer", where: [PERSONAL] },
      { name: "Nginx", where: [SCHOOL, PERSONAL] },
      { name: "Linux", where: [SCHOOL, PERSONAL] },
      { name: "Grafana & Prometheus", where: [WORK_STRABAG, PERSONAL] },
      { name: "CI/CD", where: [SCHOOL] },
      { name: "Computer Networks", where: [SCHOOL] },
    ],
  },
  {
    title: "Embedded & Hardware",
    items: [
      { name: "Raspberry Pi", where: [SCHOOL, PERSONAL] },
      { name: "GPIO & Sensors", where: [SCHOOL] },
      { name: "Computer Vision (face_recognition/dlib)", where: [SCHOOL] },
      { name: "Circuit Design (Fritzing)", where: [SCHOOL] },
      { name: "3D Printing (Fusion 360)", where: [SCHOOL] },
    ],
  },
  {
    title: "Testing & QA",
    items: [
      { name: "Mocha", where: [SCHOOL] },
      { name: "Supertest", where: [SCHOOL] },
      { name: "Jest", where: [PERSONAL] },
      { name: "Code Coverage (c8)", where: [SCHOOL] },
    ],
  },
  {
    title: "Tools & Methods",
    items: [
      { name: "Git", where: [SCHOOL, PERSONAL] },
      { name: "UML & Modeling", where: [SCHOOL] },
      { name: "Agile Project Management", where: [SCHOOL] },
      { name: "Jira & Confluence", where: [WORK_STRABAG] },
      { name: "Power BI", where: [WORK_CONSULTNETWORK, SCHOOL] },
      { name: "Visual Studio", where: [SCHOOL] },
    ],
  },
  {
    title: "Languages",
    items: [
      { name: "German (Native)", where: [SCHOOL] },
      { name: "English (B2)", where: [SCHOOL] },
    ],
  },
];

function Skills() {
  return (
    <section className="section skills">
      <h2 className="section__title">Skills</h2>
      <div className="skills__groups">
        {SKILL_GROUPS.map((group) => (
          <div key={group.title} className="skills__group">
            <h6 className="skills__group-title">{group.title}</h6>
            <table className="table">
              <tbody>
                {group.items.map((skill) => (
                  <tr key={skill.name}>
                    <td>
                      <div className="skills__item-name">{skill.name}</div>
                      <div className="skills__item-where">{skill.where.join(" · ")}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
