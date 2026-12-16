
import {
  Code,
  Palette,
  Database,
  Monitor
} from "lucide-react";

function Skills() {
  const skills = [
    { name: "HTML", icon: <Code /> },
    { name: "CSS", icon: <Palette /> },
    { name: "JavaScript", icon: <Code /> },
    { name: "React.js", icon: <Monitor /> },
    { name: "Node.js", icon: <Database /> },
    { name: "Express.js", icon: <Code /> },
    { name: "Git & GitHub", icon: <Database /> }
  ];

  return (
    <section className="section" id="skills">
      <div className="section-heading">
        <p>MY TECHNICAL KNOWLEDGE</p>
        <h2>My Skills</h2>
      </div>

      <div className="skills-container">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            {skill.icon}
            <h3>{skill.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
