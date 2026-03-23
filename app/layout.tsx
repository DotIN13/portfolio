import type { Metadata } from "next";
import { Inter, Libre_Baskerville } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Peter Zhang",
  description: "Academic & Personal Projects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${libreBaskerville.variable} flex flex-col min-h-screen`}>
        <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-zinc-50/90 border-b border-zinc-200">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl flex h-16 items-center justify-between">
            <Link href="/" className="font-serif font-bold text-xl tracking-tight text-zinc-900 hover:text-zinc-600 transition-colors">
              Peter Zhang
            </Link>
            <nav className="flex gap-6">
              <Link href="/" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
                Home
              </Link>
              <Link href="/intro" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
                Intro
              </Link>
              <Link href="/projects" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
                Projects
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12">
          {children}
        </main>

        <footer className="border-t border-zinc-200 mt-auto bg-zinc-50 py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl text-center text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} Peter. Academic Portfolio.
          </div>
        </footer>
      </body>
    </html>
  );
}
