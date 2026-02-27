import SectionTitle from "../components/SectionTitle.jsx";
import SkillTag from "../components/SkillTag.jsx";

function Skills() {
  const coreSkills = [
    "Python",
    "Flask",
    "React",
    "SQL / MySQL",
    "REST APIs",
    "ANSYS",
    "Fusion 360",
    "SolidWorks",
    "OCI / Cloud",
  ];

  return (
    <section className="section" id="skills">
      <SectionTitle
        label="Skills"
        subtitle="Stack técnico principal y herramientas que uso día a día."
      />
      <div className="skills-grid">
        {coreSkills.map((skill) => (
          <SkillTag key={skill} label={skill} />
        ))}
      </div>
    </section>
  );
}

export default Skills;
