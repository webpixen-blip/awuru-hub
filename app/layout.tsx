import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import React from "react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Avurudu Hub",
  description: "Sinhala and Tamil New Year Games Hub",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Monetag Pop-under Script Placeholder */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function(d,z,s){s.src='https://'+d+'/401/'+z;try{(document.body||document.documentElement).appendChild(s)}catch(e){}})('example-monetag-domain.com', 1234567, document.createElement('script'))
        `}} />
      </head>
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <header className="w-full p-4 bg-avurudu-red/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
              <h1 className="text-2xl font-bold text-avurudu-gold drop-shadow-md">Avurudu Hub 🌞</h1>
              <nav className="flex gap-4 text-sm font-semibold">
                <a href="/" className="hover:text-avurudu-gold transition">Home</a>
                <a href="#leaderboard" className="hover:text-avurudu-gold transition">Leaderboard</a>
              </nav>
            </div>
          </header>
          <main className="flex-1 w-full max-w-7xl mx-auto p-4 flex flex-col items-center">
            {children}
          </main>
          <footer className="w-full p-4 text-center text-white/70 text-sm bg-black/20 mt-8">
            © 2026 Avurudu Hub. Built with Next.js and Supabase.
          </footer>
        </div>
      </body>
    </html>
  );
}
