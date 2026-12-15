import type { Skill } from "../types";
import SkillCard from "./SkillCard";

interface SkillSectionProps {
  title: string;
  accent: string;
  intro: string;
  skills: Skill[];
}

export default function SkillSection({ title, accent, intro, skills }: SkillSectionProps) {
  return (
    <section className="section section-soft" id="skills">
      <div className="container">
        <h2>
          {title} <span>{accent}</span>
        </h2>
        <p className="section-intro">{intro}</p>
        <div className="skill-grid">
          {skills.map((skill) => (
            <SkillCard key={skill.title} {...skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
