import type { SocialLink } from "../types";

export default function ContactLink({ platform, label, url }: SocialLink) {
  return (
    <p>
      {platform}:{" "}
      <a href={url} target="_blank" rel="noreferrer">
        {label}
      </a>
    </p>
  );
}
