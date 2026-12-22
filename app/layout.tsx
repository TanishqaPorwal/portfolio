import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const description =
  "Tanishqa Porwal: product manager, software engineer and forward deployed engineer. MS in Information Systems Management at Carnegie Mellon; previously software developer at Tata Consultancy Services.";

export const metadata: Metadata = {
  metadataBase: new URL("https://tanishqaporwal.vercel.app"),
  title: "Tanishqa Porwal",
  description,
  openGraph: {
    title: "Tanishqa Porwal",
    description,
    url: "/",
    siteName: "Tanishqa Porwal",
    images: [{ url: "/images/headshot.jpg" }],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${newsreader.variable} ${jetbrains.variable} antialiased`}
    >
      <head>
        {/* Marks JS as available so reveal animations can hide content first */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="dot-grid min-h-screen font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
