import Navbar from "./components/Navbar";
import ProfileHeader from "./components/ProfileHeader";
import About from "./components/About";
import SkillSection from "./components/SkillSection";
import EducationSection from "./components/EducationSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import { educations, navItems, roles, skills, socialLinks } from "./data/data";
import { useActiveSection, useTheme } from "./hooks";

const sectionIds = ["home", "about", "skills", "education", "contact"];

export default function App() {
  const { theme, toggle } = useTheme();
  const activeId = useActiveSection(sectionIds);

  return (
    <>
      <Navbar
        logoText="Porto"
        logoAccent="folio."
        items={navItems}
        activeId={activeId}
        theme={theme}
        onToggleTheme={toggle}
      />

      <ProfileHeader
        title="PROFIL SAYA"
        photo="/farell.jpeg"
        name="FAREL"
        nim="2501020134"
        roles={roles}
      />

      <Reveal>
        <About
          heading="Deskripsi Diri"
          text="Halo nama saya Farel saya adalah mahasiswa universitas maritim raja ali haji (UMRAH) yang ingin belajar membuat website menggunakan HTML. saya tertarik dengan teknologi, desain, dan pemrograman."
        />
      </Reveal>

      <Reveal>
        <SkillSection
          title="Skill"
          accent="yang Dipelajari"
          intro="Berikut beberapa kemampuan yang sedang saya pelajari dan kembangkan."
          skills={skills}
        />
      </Reveal>

      <Reveal>
        <EducationSection heading="Riwayat Pendidikan:" items={educations} />
      </Reveal>

      <Reveal>
        <ContactSection heading="Sosial Media:" links={socialLinks} />
      </Reveal>

      <Footer text="@ 2026 Farel_2501020134" />
    </>
  );
}
