import type { Education, NavItem, Skill, SocialLink } from "../types";

export const navItems: NavItem[] = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang", href: "#about" },
  { label: "Skill", href: "#skills" },
  { label: "Pendidikan", href: "#education" },
  { label: "Kontak", href: "#contact" },
];

export const skills: Skill[] = [
  { icon: "H", title: "HTML", description: "Menyusun struktur halaman website." },
  { icon: "C", title: "CSS", description: "Mengatur warna, tata letak, dan tampilan." },
  { icon: "F", title: "Figma", description: "Membuat rancangan antarmuka website." },
  { icon: "G", title: "GitHub", description: "Mengenal penyimpanan dan pengelolaan kode." },
];

export const educations: Education[] = [
  { level: "SD", school: "SDN 001 Nyamuk" },
  { level: "SMP", school: "SMPN 1 Siantan Timur" },
  { level: "SMA", school: "SMAN 1 Siantan Timur" },
];

export const socialLinks: SocialLink[] = [
  {
    platform: "Instagram",
    label: "Instagram Saya",
    url: "https://www.instagram.com/fa_rel3424?stkn=MjB6NnhiMjF0ZnYw",
  },
  {
    platform: "GitHub",
    label: "GitHub Saya",
    url: "https://github.com/Farel134/belajar-hmtl.git",
  },
];

export const roles: string[] = [
  "Mahasiswa UMRAH",
  "Pemula Web Developer",
  "Suka Teknologi & Desain",
];
