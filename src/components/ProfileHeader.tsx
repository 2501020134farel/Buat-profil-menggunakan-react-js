import { useTyping } from "../hooks";

interface ProfileHeaderProps {
  title: string;
  photo: string;
  name: string;
  nim: string;
  roles: string[];
}

export default function ProfileHeader({ title, photo, name, nim, roles }: ProfileHeaderProps) {
  const typed = useTyping(roles);
  return (
    <section className="profile-header" id="home">
      <h1 className="profile-title">{title}</h1>
      <img src={photo} alt="Gambar saya" width={200} />
      <p className="profile-name">{name}</p>
      <p>{nim}</p>
      <p className="typing">{typed}</p>
    </section>
  );
}
