export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 mt-20">
      <div className="max-w-5xl mx-auto px-4 py-6 text-sm text-zinc-500">
        © {new Date().getFullYear()} Arpit Pandey
      </div>
    </footer>
  );
}
