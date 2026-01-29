import Link from "next/link";
import { Terminal } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link 
          href="/" 
          className="flex items-center gap-2 font-bold text-zinc-100 hover:text-green-400 transition-colors tracking-tight font-mono"
        >
          <Terminal size={18} className="text-green-500" />
          <span>arpit.shop</span>
        </Link>

        <div className="flex gap-6 text-sm font-medium text-zinc-400 font-mono">
          <Link href="/problems" className="hover:text-green-400 transition-colors">
            /problems
          </Link>
          <Link href="/about" className="hover:text-green-400 transition-colors">
            /about
          </Link>
          <Link href="/contact" className="hover:text-green-400 transition-colors">
            /contact
          </Link>
        </div>
      </div>
    </nav>
  );
}