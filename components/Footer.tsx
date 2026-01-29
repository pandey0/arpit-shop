import { GitBranch, Wifi } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-zinc-950 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600 font-mono">
        <div>
          © {new Date().getFullYear()} ARPIT_PANDEY. ALL_SYSTEMS_OPERATIONAL.
        </div>
        <div className="flex gap-6 uppercase tracking-widest">
          <div className="flex items-center gap-2 hover:text-zinc-400 transition-colors">
            <GitBranch size={12} />
            <span>v2.5.0-prod</span>
          </div>
          <div className="flex items-center gap-2 text-green-900 hover:text-green-500 transition-colors cursor-help" title="System Online">
            <Wifi size={12} />
            <span>Signal: Strong</span>
          </div>
        </div>
      </div>
    </footer>
  );
}