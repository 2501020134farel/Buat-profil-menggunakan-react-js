import type { SocialLink } from "../types";
import ContactLink from "./ContactLink";

interface ContactSectionProps {
  heading: string;
  links: SocialLink[];
}

export default function ContactSection({ heading, links }: ContactSectionProps) {
  return (
    <section className="section contact-section" id="contact">
      <h2 className="center-heading">{heading}</h2>
      <div className="contact-links">
        {links.map((link) => (
          <ContactLink key={link.platform} {...link} />
        ))}
      </div>
    </section>
  );
}
