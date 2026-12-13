import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { NeonMark } from "@/components/neon-mark";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/icons";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Apps built on Neon: live demos and source code";
const description =
  "See how apps use Neon Postgres, Auth and Realtime. Filter by service, try live demos and explore the source code on GitHub.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://build-on-neon.vercel.app"),
  openGraph: {
    title,
    description,
    type: "website",
    images: [{
      url: "/opengraph-image.png",
      type: "image/png",
      width: 1200,
      height: 630,
      alt: "Apps built on Neon, with screenshots of Chat with Neon, Rate My Pricing and Branch Explorer.",
    }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="font-sans">
        <header className="sticky top-0 z-10 border-b border-line bg-background">
          <div className="container-width flex h-16 items-center justify-between">
            <Link href="/" aria-label="Build on Neon Platform home">
              <NeonMark className="h-6 w-auto" />
            </Link>
            <nav aria-label="Resources" className="flex items-center gap-5 sm:gap-8">
              <a
                href="https://github.com/neon-solutions/build-on-neon-platform"
                target="_blank"
                rel="noreferrer"
                className="action"
              >
                <GitHubIcon className="size-4" />
                GitHub
              </a>
              <a href="https://neon.com" target="_blank" rel="noreferrer" className="action">
                neon.com <ArrowUpRightIcon className="size-4" />
              </a>
            </nav>
          </div>
        </header>
        <main className="container-width pt-8 pb-16 sm:pt-14 sm:pb-24">
          <h1 className="mb-4 text-[clamp(2rem,9vw,3.75rem)] leading-tight font-medium tracking-[-0.055em] sm:mb-6">
            Apps built on Neon
          </h1>
          {children}
        </main>
      </body>
    </html>
  );
}
