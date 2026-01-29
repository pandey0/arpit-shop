import Link from "next/link";
import { Terminal, User, Cpu, ArrowRight, FileText } from "lucide-react";

export default function AboutPage() {
  return (
    <section className="max-w-4xl mx-auto space-y-12 font-mono text-green-500">
      
      {/* --- Header: System File Metadata --- */}
      <header className="border-b border-green-900/50 pb-8 space-y-4">
        <div className="flex items-center gap-2 text-green-800 text-xs uppercase tracking-widest">
          <Terminal size={12} />
          <span>ROOT / USERS / ARPIT / BIO.LOG</span>
        </div>
        
        <h1 className="text-3xl font-bold tracking-tight text-green-400 flex items-center gap-3">
          <User size={28} className="text-green-600"/> 
          About Operator
        </h1>
        
        <p className="text-zinc-500 text-sm max-w-xl border-l-2 border-green-900/50 pl-4">
         {'>'} SUBJECT: Engineering Philosophy<br/>
          {'>'} STATUS: Active
        </p>
      </header>

      {/* --- Main Content: Console Log Style --- */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Left: Content Stream */}
        <div className="md:col-span-8 space-y-8 text-zinc-400 leading-relaxed text-sm">
          
          <p>
            <span className="text-green-800 mr-2">01</span>
            I’m a <strong className="text-green-400">Software Development Engineer</strong> who enjoys turning ambiguous problems into clear, reliable systems.
          </p>

          <p>
            <span className="text-green-800 mr-2">02</span>
            I care deeply about <strong className="text-green-300">correctness</strong>, <strong className="text-green-300">clear system boundaries</strong>, and <strong className="text-green-300">predictable behavior under load</strong>. Whether I’m working on a production platform, a distributed pipeline, or a frontend interaction system, I try to understand the constraints first before writing code.
          </p>

          <p>
            <span className="text-green-800 mr-2">03</span>
            My work often spans multiple surfaces — public-facing applications, internal tools, and execution-critical runtimes — and I design them with <strong className="text-green-300">separation of concerns</strong> and failure isolation in mind.
          </p>

          <p>
            <span className="text-green-800 mr-2">04</span>
            I use modern tools to move faster, but system design decisions are intentional and human-led. I prefer software that is <strong className="text-green-300">easy to reason about</strong> over software that is merely impressive.
          </p>

          <div className="pt-8 border-t border-green-900/30">
            <p className="flex items-center gap-2 text-zinc-500">
              <span className="text-green-800 animate-pulse">_</span>
              If you’re interested in how I approach real-world problems, the 
              <Link href="/problems" className="text-green-400 hover:text-white underline decoration-green-800 underline-offset-4 transition-colors">
                Problems Database
              </Link> 
              is the best place to start.
            </p>
          </div>

        </div>

        {/* Right: Sidebar Stats (Visual Decoration) */}
        <div className="md:col-span-4 space-y-6">
          <div className="bg-black border border-green-900/50 p-6">
            <h3 className="text-xs font-bold text-green-700 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Cpu size={14} /> Core Parameters
            </h3>
            <ul className="space-y-3 text-xs">
              <li className="flex justify-between">
                <span className="text-zinc-500">Focus</span>
                <span className="text-green-400">Backend Systems</span>
              </li>
              <li className="flex justify-between">
                <span className="text-zinc-500">Language</span>
                <span className="text-green-400">TypeScript / Python</span>
              </li>
              <li className="flex justify-between">
                <span className="text-zinc-500">Location</span>
                <span className="text-green-400">Bengaluru, IN</span>
              </li>
            </ul>
          </div>
          
          <div className="p-4 border border-green-900/30 border-dashed text-center">
             <FileText size={24} className="mx-auto text-green-800 mb-2"/>
             <div className="text-[10px] text-green-600 uppercase">Resume_File_Missing</div>
          </div>
        </div>

      </div>
    </section>
  );
}