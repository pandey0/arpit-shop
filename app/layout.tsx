import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";

// Initialize font
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "arpit.shop | SYSTEM_ONLINE",
  description: "Engineering storefront — real-world problems, solved.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body 
        className={`${inter.className} bg-zinc-950 text-zinc-100 antialiased min-h-screen flex flex-col selection:bg-green-500 selection:text-black relative`}
      >
        {/* Global Monitor Grid Background */}
        <div className="fixed inset-0 z-[-1] pointer-events-none bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>

        {/* Navbar Removed Here */}
        
        <main className="max-w-7xl mx-auto w-full px-4 md:px-6 py-8 md:py-12 flex-grow relative z-10">
          {children}
        </main>
        
        <Footer />
      </body>
    </html>
  );
}