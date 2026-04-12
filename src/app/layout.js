import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Amanda Devyana - AI & Machine Learning Enthusiast",
  description:
    "Portfolio Amanda Devyana — Mahasiswa Informatika UDINUS yang fokus pada AI, Machine Learning, dan Data Science.",
  openGraph: {
    title: "Amanda Devyana - AI & Machine Learning Enthusiast",
    description:
      "Portfolio Amanda Devyana — Mahasiswa Informatika UDINUS yang fokus pada AI, Machine Learning, dan Data Science.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
