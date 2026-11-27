import "./globals.css";
import { IBM_Plex_Mono, Outfit, Syne } from "next/font/google";

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display",
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata = {
  title: "TerTech | Software Solutions",
  description:
    "Custom software, websites, mobile apps, and digital solutions for growing businesses.",
  icons: {
    icon: "https://textavatars.com/api?name=TTS&size=512&background=070B14&color=5B9DFF&length=3&rounded=true&bold=true",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
