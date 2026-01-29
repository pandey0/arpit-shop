import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="border-b border-neutral-200 py-4 mb-8 bg-white">
      <div className="container mx-auto px-4 max-w-5xl flex justify-between items-center">
        <Link href="/" className="font-bold text-lg tracking-tight hover:text-neutral-600 transition-colors">
          arpit.shop
        </Link>
        <div className="flex gap-6 text-sm font-medium text-neutral-500">
          <Link href="/problems" className="hover:text-black transition-colors">Problems</Link>
          <Link href="/about" className="hover:text-black transition-colors">About</Link>
          <Link href="/contact" className="hover:text-black transition-colors">Contact</Link>
        </div>
      </div>
    </nav>
  );
}