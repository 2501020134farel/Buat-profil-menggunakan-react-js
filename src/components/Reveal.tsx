import type { ReactNode } from "react";
import { useReveal } from "../hooks";

interface RevealProps {
  children: ReactNode;
}

export default function Reveal({ children }: RevealProps) {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref} className="reveal">{children}</div>;
}
