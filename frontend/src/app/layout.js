import { Archivo, Fraunces } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/Toaster";
import Header from "@/components/Header";
import VisitorTracker from "@/components/VisitorTracker";
import { ThemeProvider } from "@/context/ThemeContext";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

export const metadata = {
  title: "H-Mate - Your Digital Mentor",
  description:
    "Temukan karier impianmu dengan bantuan AI. Platform edukasi untuk Indonesia Emas 2045.",
  keywords: [
    "karier",
    "ai",
    "edukasi",
    "bimbingan",
    "tes minat bakat",
    "indonesia",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <meta
          name="google-site-verification"
          content="gCMZDvDQ_U2QHTFv1hoE9XC76oZF7t2Z1k7d19EJj0o"
        />
      </head>
      <body
        className={`${archivo.variable} ${fraunces.variable} bg-[var(--hm-bg)] text-[var(--hm-text)] transition-colors duration-300`}
      >
        <ThemeProvider>
          <Header />
          <VisitorTracker />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
