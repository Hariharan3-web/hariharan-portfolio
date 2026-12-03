import "./Education.css";

const education = [
  {
    number: "01",
    type: "DEGREE",
    title: "B.Tech Information Technology",
    institution: "AVS College of Technology",
    location: "Salem, Tamil Nadu",
    year: "2022 – 2026",
    description:
      "Studied Information Technology with a focus on programming, software development and modern technologies.",
  },
  {
    number: "02",
    type: "PROFESSIONAL COURSE",
    title: "Graphic Design & Communication",
    institution: "Image Creative Education",
    location: "Salem, Tamil Nadu",
    year: "2026",
    description:
      "Developed creative skills in graphic design, visual communication and digital design tools.",
  },
];

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-heading">
        <span>MY QUALIFICATIONS</span>
        <h2>
          Education & <span>Learning.</span>
        </h2>
        <p>
          My academic journey and professional creative learning.
        </p>
      </div>

      <div className="education-grid">
        {education.map((item) => (
          <div className="education-card" key={item.number}>
            <div className="education-card-top">
              <span className="education-number">{item.number}</span>
              <span className="education-type">{item.type}</span>
            </div>

            <div className="education-year">{item.year}</div>

            <h3>{item.title}</h3>

            <h4>{item.institution}</h4>

            <span className="education-location">
              📍 {item.location}
            </span>

            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;