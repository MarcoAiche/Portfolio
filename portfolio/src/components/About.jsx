import React from "react";

const PUBLIC_URL = process.env.PUBLIC_URL;

function About() {
  return (
    <section className="section about">
      <h2 className="section__title">About Me</h2>

      <div className="about__layout">
        <div className="about__photo-wrap lighten">
          <img
            className="about__photo"
            src={`${PUBLIC_URL}/Foto.png`}
            alt="Marco Aichholzer"
          />
        </div>

        <div className="about__content">
          <p>
            I'm a software developer based in Carinthia, Austria.
          </p>
          <p>
            I graduated from HTL Villach's Computer Science department in
            2024. I went on to study Informatics and Computer Engineering at
            TU Graz, but left after a year to focus on hands-on work and
            personal projects.
          </p>
          <p>
            Along the way, I've worked on projects spanning full-stack web
            apps, machine learning, and embedded hardware, and gained
            hands-on experience through internships in IT operations and BI
            development.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
