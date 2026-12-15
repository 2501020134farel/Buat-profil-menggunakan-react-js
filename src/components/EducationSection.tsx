import type { Education } from "../types";
import EducationCard from "./EducationCard";

interface EducationSectionProps {
  heading: string;
  items: Education[];
}

export default function EducationSection({ heading, items }: EducationSectionProps) {
  return (
    <section className="section container" id="education">
      <h2 className="center-heading">{heading}</h2>
      <ul className="education-list">
        {items.map((item) => (
          <EducationCard key={item.level} {...item} />
        ))}
      </ul>
    </section>
  );
}
