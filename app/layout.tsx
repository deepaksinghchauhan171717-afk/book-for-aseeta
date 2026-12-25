import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Book for Aseeta",
  description: "Simple ticket booking for events in Pune",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-bold tracking-tight text-amber-400">
              Book for Aseeta
            </Link>
            <div className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-amber-400 transition">
                Home
              </Link>
              <Link href="/bookings" className="hover:text-amber-400 transition">
                My Bookings
              </Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
