import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Problem } from '@/content/problems';

export default function ProblemCard({ problem }: { problem: Problem }) {
  return (
    <div className="flex flex-col h-full border border-neutral-200 p-6 hover:border-neutral-900 transition-colors bg-white">
      <div className="flex-grow">
        <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
          {problem.category}
        </span>
        <h3 className="text-xl font-bold mt-2 mb-3">
          <Link href={problem.href} className="hover:underline underline-offset-4 decoration-1">
            {problem.title}
          </Link>
        </h3>
        <p className="text-sm text-neutral-600 mb-6 leading-relaxed">
          {problem.description}
        </p>
      </div>
      
      {/* Footer of card */}
      <div className="pt-4 border-t border-neutral-100 flex justify-between items-center">
        <div className="flex gap-2">
          {problem.tags.slice(0, 2).map(tag => (
             <span key={tag} className="text-[10px] bg-neutral-100 px-2 py-1 rounded text-neutral-600">
               {tag}
             </span>
          ))}
        </div>
        
        {/* Deep Dive Link */}
        <Link href={problem.href} className="text-xs font-medium flex items-center gap-1 hover:gap-2 transition-all">
          View Case Study <ArrowUpRight size={12} />
        </Link>
      </div>
    </div>
  );
}