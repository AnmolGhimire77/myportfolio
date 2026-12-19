
import {
  Atom,
  Braces,
  Brush,
  Database,
  GitBranch,
  Server,
  Workflow
} from "lucide-react";

function Skills() {
  const skills = [
    { name: "HTML", icon: <Braces /> },
    { name: "CSS", icon: <Brush /> },
    { name: "JavaScript", icon: <Workflow /> },
    { name: "React.js", icon: <Atom /> },
    { name: "Node.js", icon: <Server /> },
    { name: "Express.js", icon: <Database /> },
    { name: "Git & GitHub", icon: <GitBranch /> }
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
