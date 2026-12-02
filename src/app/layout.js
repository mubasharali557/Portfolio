import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer/page";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Mubashar Ali | Portfolio",
  description: "Personal portfolio built with Next.js and Tailwind CSS",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#03050a",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="font-sans bg-[#03050a] text-slate-100 antialiased overflow-x-clip selection:bg-cyan-400/25 selection:text-cyan-100">
        {children}
        <Footer />
      </body>
    </html>
  );
}
