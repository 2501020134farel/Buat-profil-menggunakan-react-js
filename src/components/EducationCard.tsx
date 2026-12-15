import type { Education } from "../types";

export default function EducationCard({ level, school }: Education) {
  return (
    <li className="skill-card">
      <div className="skill-icon">{level}</div>
      <p>{school}.</p>
    </li>
  );
}
