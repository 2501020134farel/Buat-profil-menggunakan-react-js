interface FooterProps {
  text: string;
}

export default function Footer({ text }: FooterProps) {
  return (
    <>
      <hr />
      <p className="footer">{text}</p>
    </>
  );
}
