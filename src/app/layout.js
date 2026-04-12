import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const seoDescription =
  "Portfolio Amanda Devyana - Mahasiswa Informatika UDINUS yang fokus pada AI, Machine Learning, dan Data Science.";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Amanda Devyana - Portofolio",
  description: seoDescription,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/logo.jpg", type: "image/jpeg" },
    ],
    shortcut: "/favicon.ico",
    apple: "/images/logo.jpg",
  },
  openGraph: {
    title: "Amanda Devyana - Portofolio",
    description: seoDescription,
    type: "website",
    images: [
      {
        url: "/images/logo.jpg",
        width: 736,
        height: 736,
        alt: "Logo Amanda Devyana",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Amanda Devyana - Portofolio",
    description: seoDescription,
    images: ["/images/logo.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
