import ProblemCard from "@/components/ProblemCard";
import { problems } from "@/content/problems";
import { Terminal, ArrowDownWideNarrow } from "lucide-react";

export default function ProblemsPage() {
  return (
    <div className="py-12 space-y-12">
      
      {/* --- Header Section --- */}
      <header className="space-y-6 max-w-3xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-neutral-400 mb-2">
            <Terminal size={18} />
            <span className="text-xs font-mono uppercase tracking-widest">Engineering Archive</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900">
            Solved Problems
          </h1>
        </div>
        <p className="text-lg text-neutral-600 leading-relaxed">
          A collection of technical case studies. Each item represents a specific 
          engineering challenge—from distributed backend architectures to 
          interaction-heavy frontend systems.
        </p>
      </header>

      {/* --- Inventory Control Bar --- */}
      <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
        <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
          Inventory Count: 0{problems.length}
        </span>
        
        {/* Decorative Sort/Filter visual */}
        <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
          <ArrowDownWideNarrow size={14} />
          <span>Newest First</span>
        </div>
      </div>

      {/* --- The Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
        {problems.map((problem) => (
          <ProblemCard key={problem.id} problem={problem} />
        ))}
      </div>

      {/* --- Footer Note --- */}
      <div className="text-center pt-12 border-t border-neutral-100">
        <p className="text-sm text-neutral-400 italic">
          More case studies available upon request.
        </p>
      </div>
    </div>
  );
}