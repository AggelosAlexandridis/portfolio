import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aggelos Alexandridis | Software Engineer",
  description: "Personal portfolio built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* We force a super dark background (#050505) directly on the body
        to ensure it works regardless of your global CSS setup.
      */}
      <body className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden">
        {/* --- THE AURORA BACKGROUND EFFECT --- */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          {/* Main Top-Right Teal/Blue Glow */}
          <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[60%] rounded-full bg-gradient-to-br from-teal-500/25 to-blue-600/25 blur-[120px]" />

          {/* Secondary Top-Left Cyan Glow (makes it spread across the top) */}
          <div className="absolute -top-[10%] left-[10%] w-[50%] h-[40%] rounded-full bg-cyan-600/15 blur-[120px]" />
        </div>

        {/* Main content container */}
        <main className="max-w-6xl mx-auto px-4 py-12 md:py-24 relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
