import {
  FaFacebook,
  FaLinkedin,
  FaWhatsapp,
  FaGithub,
  FaGlobe,
  FaPaintBrush,
  FaCog,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";
import { SiNextdotjs, SiMongodb } from "react-icons/si";

export const navItems = [
  { name: "Home", link: "#home" },
  { name: "About", link: "#about" },
  { name: "Skills", link: "#skills" },
  { name: "Services", link: "#services" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

export const socials = [
  {
    icon: FaFacebook,
    link: "https://facebook.com",
    color: "#1877F2",
    label: "Facebook",
  },
  {
    icon: FaLinkedin,
    link: "https://linkedin.com/in/mubashar-ali",
    color: "#0A66C2",
    label: "LinkedIn",
  },
  {
    icon: FaWhatsapp,
    link: "https://wa.me/923245233273",
    color: "#25D366",
    label: "WhatsApp",
  },
  {
    icon: FaGithub,
    link: "https://github.com/mubasharali557",
    color: "#FFFFFF",
    label: "GitHub",
  },
];

export const services = [
  {
    icon: FaGlobe,
    title: "Full Stack Development",
    desc: "Building responsive, fast, and scalable web applications tailored to your needs.",
    accent: "from-cyan-400 to-blue-500",
    glow: "rgba(34, 211, 238, 0.16)",
  },
  {
    icon: FaPaintBrush,
    title: "Frontend Development",
    desc: "Crafting intuitive and user-friendly designs with modern tools and practices.",
    accent: "from-amber-400 to-orange-500",
    glow: "rgba(251, 191, 36, 0.16)",
  },
  {
    icon: FaCog,
    title: "Backend Development",
    desc: "Creating robust, secure, and scalable server-side applications and APIs.",
    accent: "from-slate-300 to-slate-500",
    glow: "rgba(148, 163, 184, 0.16)",
  },
  {
    icon: FaGithub,
    title: "Version Control",
    desc: "Managing repositories, version control, and collaborative development.",
    accent: "from-indigo-400 to-fuchsia-500",
    glow: "rgba(167, 139, 250, 0.16)",
  },
];

export const projects = [
  {
    img: "/image/p10.webp",
    title: "Watch Website",
    desc: "Timepieces curated with intention — a full MERN stack store with admin panel, JWT auth, and payment system.",
    link: "https://watch-3.vercel.app/",
  },
  {
    img: "/image/p9.webp",
    title: "AI Image Website",
    desc: "Full MERN stack AI-image store with admin panel, JWT auth, and payment system.",
    link: "https://my-st-iy2.vercel.app/",
  },
  {
    img: "/image/p1.webp",
    title: "E-Commerce Website",
    desc: "Full MERN stack e-commerce store with admin panel, JWT auth, and payment system.",
    link: "https://stowave.com/",
  },
  {
    img: "/image/p2.webp",
    title: "Shopping Website",
    desc: "An online kirana & lifestyle store with everyday essentials, groceries, and home care products.",
    link: "https://shopfrontend-beta.vercel.app/",
  },
  {
    img: "/image/p3.webp",
    title: "Emaanmall Shopping Website",
    desc: "Full-stack blog platform with CRUD, image upload, and role-based authentication.",
    link: "https://emaanmall.com/",
  },
  {
    img: "/image/p4.webp",
    title: "Medmate Website",
    desc: "Your online home for healthcare — full MERN stack store with admin panel, JWT auth, and payments.",
    link: "https://medmate.com.au/",
  },
  {
    img: "/image/p5.webp",
    title: "HS Electric Store",
    desc: "Full MERN stack e-commerce store with admin panel, JWT auth, and payment system.",
    link: "https://hselectricstore.com/",
  },
  {
    img: "/image/p6.webp",
    title: "J.Jamshad",
    desc: "Full MERN stack e-commerce store with admin panel, JWT auth, and payment system.",
    link: "https://j-jamshad-website.vercel.app/",
  },
  {
    img: "/image/p7.webp",
    title: "Daymora Web Solutions",
    desc: "A professional web solutions company helping businesses build a strong online presence.",
    link: "https://daymora-web-solutions.vercel.app/",
  },
  {
    img: "/image/p8.webp",
    title: "Institute of Career Development",
    desc: "Web solutions helping businesses build a strong online presence and achieve digital goals.",
    link: "https://manzoor-dun.vercel.app/",
  },
];

export const games = [
  {
    img: "/image/game-color-block.webp",
    title: "Color Block",
    desc: "A campaign-driven color block matching puzzle game with stage progression, daily rewards, and arcade visuals.",
    link: "https://color-block-matching.vercel.app/",
  },
  {
    img: "/image/game-nut-sort.webp",
    title: "Nut Sort Puzzle",
    desc: "A vibrant 3D workshop nut-sorting puzzle game featuring progressive levels and engaging color-matching mechanics.",
    link: "https://nut-slotting-puzzle.vercel.app/",
  },
  {
    img: "/image/game-color-sort.webp",
    title: "Color Sort Puzzle",
    desc: "An atmospheric water-sort puzzle game with colorful bottle sorting challenges, stage progression, and achievements.",
    link: "https://color-sort-puzzle-eight.vercel.app/",
  },
];

export const skills = [
  { name: "HTML", icon: FaHtml5, color: "#E34F26", level: 90 },
  { name: "CSS", icon: FaCss3Alt, color: "#1572B6", level: 85 },
  { name: "JavaScript", icon: FaJs, color: "#F7DF1E", level: 80 },
  { name: "React", icon: FaReact, color: "#61DAFB", level: 75 },
  { name: "Next.js", icon: SiNextdotjs, color: "#A78BFA", level: 70 },
  { name: "Node.js", icon: FaNodeJs, color: "#339933", level: 75 },
  { name: "Python", icon: FaPython, color: "#3776AB", level: 70 },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248", level: 65 },
  { name: "GitHub", icon: FaGithub, color: "#F05032", level: 80 },
];
