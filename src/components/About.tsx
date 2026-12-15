interface AboutProps {
  heading: string;
  text: string;
}

export default function About({ heading, text }: AboutProps) {
  return (
    <section className="section container" id="about">
      <h2 className="center-heading">{heading}</h2>
      <p className="about-text">{text}</p>
    </section>
  );
}
