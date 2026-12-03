import "./Skills.css";

const skillGroups = [
  {
    title: "Graphic Design",
    skills: [
      { name: "Photoshop", mark: "Ps", color: "#31A8FF" },
      { name: "Illustrator", mark: "Ai", color: "#FF9A00" },
      { name: "InDesign", mark: "Id", color: "#FF3366" },
      { name: "Canva", mark: "C", color: "#00C4CC" },
    ],
  },
  {
    title: "Video Editing",
    skills: [
      { name: "Premiere Pro", mark: "Pr", color: "#9999FF" },
    ],
  },
  {
    title: "Digital Marketing",
    skills: [
      { name: "Meta Ads", mark: "∞", color: "#0866FF" },
      { name: "Google Ads", mark: "G", color: "#4285F4" },
    ],
  },
  {
    title: "Web Development",
    skills: [
      { name: "HTML5", mark: "5", color: "#E34F26" },
      { name: "CSS3", mark: "3", color: "#1572B6" },
      { name: "JavaScript", mark: "JS", color: "#F7DF1E" },
      { name: "React", mark: "⚛", color: "#61DAFB" },
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-heading">
        <span>MY EXPERTISE</span>
        <h2>
          Skills & <span>Tools.</span>
        </h2>
        <p>
          The creative tools and technologies I use to bring ideas to life.
        </p>
      </div>

      <div className="skills-groups">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>

            <div className="skills-grid">
              {group.skills.map((skill) => (
                <div className="skill-card" key={skill.name}>
                  <div
                    className="skill-logo"
                    style={{
                      color: skill.color,
                      borderColor: skill.color,
                    }}
                  >
                    <span>{skill.mark}</span>
                  </div>

                  <h4>{skill.name}</h4>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;