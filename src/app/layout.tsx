import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer";

const ibmPlexSans = IBM_Plex_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tahirahmedt.com"),
  title: {
    default: "Tahir Ahmed T (tahirahmedt) — Full Stack Developer",
    template: "%s | Tahir Ahmed T",
  },
  description:
    "Tahir Ahmed T (tahirahmedt) is a Senior SDE at Autodesk and Full Stack Developer with 7+ years of experience in React, Next.js, Node.js, TypeScript, and cloud technologies.",
  keywords: [
    "tahirahmedt",
    "Tahir Ahmed",
    "Tahir Ahmed T",
    "Full Stack Developer",
    "Senior SDE",
    "Autodesk",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
  ],
  authors: [{ name: "Tahir Ahmed T", url: "https://tahirahmedt.com" }],
  creator: "Tahir Ahmed T",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Tahir Ahmed T (tahirahmedt) — Full Stack Developer",
    description:
      "Senior SDE at Autodesk with 7+ years of experience in React, Next.js, Node.js, TypeScript, and cloud technologies.",
    url: "https://tahirahmedt.com",
    siteName: "tahirahmedt",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Tahir Ahmed T (tahirahmedt) — Full Stack Developer",
    description:
      "Senior SDE at Autodesk with 7+ years of experience in React, Next.js, Node.js, and TypeScript.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} font-sans antialiased min-h-screen flex flex-col selection:bg-accent-4 selection:text-accent-12 relative`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] -z-10 bg-linear-to-b from-accent-3/60 via-accent-2/20 to-transparent"
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
