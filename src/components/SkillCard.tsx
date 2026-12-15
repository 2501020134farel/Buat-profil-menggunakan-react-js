import type { Skill } from "../types";

export default function SkillCard({ icon, title, description }: Skill) {
  return (
    <article className="skill-card">
      <div className="skill-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
