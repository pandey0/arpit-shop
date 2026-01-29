// import Link from "next/link";
// import { problems } from "@/content/problems";
// import { Terminal, Folder, FileCode, ArrowRight, Search, Database, Cpu, Shield } from "lucide-react";

// export default function ProblemsPage() {
//   return (
//     <div className="space-y-8 font-mono text-green-500">
      
//       {/* --- Header: Directory Breadcrumbs & Search --- */}
//       <div className="flex flex-col md:flex-row gap-6 justify-between items-end border-b border-green-900/50 pb-6">
//         <div className="space-y-2">
//           <div className="flex items-center gap-2 text-xs text-green-800 uppercase tracking-widest">
//             <Terminal size={12} />
//             <span>root / home / arpit / engineering_problems</span>
//           </div>
//           <h1 className="text-3xl font-bold text-green-400">
//             /archive
//           </h1>
//           <p className="text-sm text-green-600 max-w-xl">
//              Accessing case study database...<br/>
//              Found {problems.length} entries. Loading indices...
//           </p>
//         </div>

//         {/* Decorative Search Box */}
//         <div className="w-full md:w-auto">
//           <div className="relative group">
//             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//               <span className="text-green-800 group-hover:text-green-500 transition-colors"></span>
//             </div>
//             <input
//               type="text"
//               placeholder="grep 'system_design'"
//               disabled
//               className="bg-black border border-green-900 text-green-400 text-sm rounded-none focus:ring-1 focus:ring-green-500 focus:border-green-500 block w-full md:w-64 pl-8 p-2.5 cursor-not-allowed opacity-70"
//             />
//             <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
//               <Search size={14} className="text-green-800" />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* --- The Grid (File List) --- */}
//       <div className="grid grid-cols-1 gap-4">
        
//         {/* Table Header (Visual Only) */}
//         <div className="hidden md:grid grid-cols-12 gap-4 text-[10px] uppercase tracking-widest text-green-800 border-b border-green-900/30 pb-2 px-4">
//           <div className="col-span-6">Filename / Description</div>
//           <div className="col-span-2">Category</div>
//           <div className="col-span-2">Tags</div>
//           <div className="col-span-2 text-right">Access</div>
//         </div>

//         {problems.map((p, i) => (
//           <Link key={p.id} href={p.href} className="group block">
//             <article className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center border border-green-900/30 bg-black p-4 hover:bg-green-900/10 hover:border-green-500 transition-all duration-300 relative overflow-hidden">
              
//               {/* Row Highlight Line */}
//               <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>

//               {/* Col 1: Title & Desc */}
//               <div className="col-span-1 md:col-span-6 space-y-2">
//                 <div className="flex items-center gap-3">
//                    <FileCode size={18} className="text-green-700 group-hover:text-green-400" />
//                    <h3 className="text-lg font-bold text-green-100 group-hover:text-green-400 transition-colors">
//                      {p.title}
//                      <span className="text-green-800 text-xs font-normal ml-2">.mdx</span>
//                    </h3>
//                 </div>
//                 <p className="text-xs text-green-600/80 line-clamp-2 md:pl-8">
//                   {p.description}
//                 </p>
//               </div>

//               {/* Col 2: Category */}
//               <div className="col-span-1 md:col-span-2">
//                 <div className="flex items-center gap-2 text-xs text-green-500">
//                   {p.category === "System Integrity" ? <Shield size={12}/> : 
//                    p.category === "Realtime & AI Product" ? <Cpu size={12}/> : 
//                    <Database size={12}/>}
//                   <span>{p.category}</span>
//                 </div>
//               </div>

//               {/* Col 3: Tags */}
//               <div className="col-span-1 md:col-span-2">
//                 <div className="flex flex-wrap gap-1">
//                   {p.tags.slice(0, 2).map(tag => (
//                     <span key={tag} className="text-[10px] border border-green-900 px-1 text-green-700 bg-green-950/30">
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Col 4: Action */}
//               <div className="col-span-1 md:col-span-2 flex md:justify-end">
//                 <span className="text-xs font-bold text-green-800 group-hover:text-green-400 flex items-center gap-2 transition-colors">
//                   [EXECUTE] <ArrowRight size={14} />
//                 </span>
//               </div>

//             </article>
//           </Link>
//         ))}
//       </div>

//       {/* --- Footer Status --- */}
//       <div className="border-t border-green-900/50 pt-6 flex justify-between items-center text-[10px] uppercase text-green-800">
//         <div>Total_Objects: {problems.length}</div>
//         <div>/end_of_buffer</div>
//       </div>

//     </div>
//   );
// }

"use client";

import { useState } from "react";
import Link from "next/link";
import { problems } from "@/content/problems";
import { Terminal, FileCode, ArrowRight, Search, Database, Cpu, Shield, Loader2, Plus, Eye, MonitorPlay } from "lucide-react";
import GalleryModal from "@/components/GalleryModal";

// --- Personal "Idea Dump" Data ---
const UPCOMING_IDEAS = [
  {
    title: "MoneTrix",
    desc: "Personal finance tracker focusing on expense categorization and spending analytics.",
    status: "DEVELOPMENT", 
    tags: ["React Native", "Fintech"],
    priority: "HIGH"
  },
  {
    title: "BuddyStreak",
    desc: "Social accountability platform. Gamifying habits through multiplayer streak mechanics.",
    status: "PLANNING",
    tags: ["Mobile", "Social Graph"],
    priority: "MED"
  },
  {
    title: "LeetCode Mentor AI",
    desc: "Voice-enabled coding interview partner that helps break down DSA problems in real-time.",
    status: "CONCEPT",
    tags: ["LLM", "Voice", "Python"],
    priority: "LOW"
  }
];

export default function ProblemsPage() {
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(null);

  // Helper to get the full problem object for the modal
  const selectedProblem = problems.find(p => p.id === selectedProblemId);

  return (
    <div className="space-y-16 font-mono text-green-500">
      
      {/* --- Header & Search --- */}
      <div className="flex flex-col md:flex-row gap-6 justify-between items-end border-b border-green-900/50 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-green-800 uppercase tracking-widest">
            <Terminal size={12} />
            <span>root / home / arpit / engineering_problems</span>
          </div>
          <h1 className="text-3xl font-bold text-green-400">
            /archive
          </h1>
          <p className="text-sm text-green-600 max-w-xl">
             Accessing case study database...<br/>
             Found {problems.length} entries. Loading indices...
          </p>
        </div>

        {/* Decorative Search Box */}
        <div className="w-full md:w-auto">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-green-800 group-hover:text-green-500 transition-colors"></span>
            </div>
            <input
              type="text"
              placeholder="grep 'system_design'"
              disabled
              className="bg-black border border-green-900 text-green-400 text-sm rounded-none focus:ring-1 focus:ring-green-500 focus:border-green-500 block w-full md:w-64 pl-8 p-2.5 cursor-not-allowed opacity-70"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <Search size={14} className="text-green-800" />
            </div>
          </div>
        </div>
      </div>

      {/* --- The Project Grid --- */}
      <div className="grid grid-cols-1 gap-4">
        
        {/* Table Header (Visual) */}
        <div className="hidden md:grid grid-cols-12 gap-4 text-[10px] uppercase tracking-widest text-green-800 border-b border-green-900/30 pb-2 px-4">
          <div className="col-span-6">Filename / Description</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-2">Tags</div>
          <div className="col-span-2 text-right">Preview</div>
        </div>

        {problems.map((p) => (
          <div key={p.id} className="flex gap-2">
            
            {/* 1. Main Clickable Card (Takes user to page) */}
            <Link href={p.href} className="flex-grow group relative block">
              <article className="h-full grid grid-cols-1 md:grid-cols-10 gap-4 items-center border border-green-900/30 bg-black p-4 hover:bg-green-900/10 hover:border-green-500 transition-all duration-300 relative overflow-hidden">
                
                {/* Highlight Line */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>

                {/* Content */}
                <div className="col-span-1 md:col-span-6 space-y-2">
                  <div className="flex items-center gap-3">
                    <FileCode size={18} className="text-green-700 group-hover:text-green-400" />
                    <h3 className="text-lg font-bold text-green-100 group-hover:text-green-400 transition-colors">
                      {p.title}
                      <span className="text-green-800 text-xs font-normal ml-2">.mdx</span>
                    </h3>
                  </div>
                  <p className="text-xs text-green-600/80 line-clamp-2 md:pl-8">
                    {p.description}
                  </p>
                </div>

                <div className="col-span-1 md:col-span-2 flex items-center gap-2 text-xs text-green-500">
                    {p.category === "System Integrity" ? <Shield size={12}/> : <Database size={12}/>}
                    <span>{p.category}</span>
                </div>

                <div className="col-span-1 md:col-span-2 flex flex-wrap gap-1">
                    {p.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="text-[10px] border border-green-900 px-1 text-green-700 bg-green-950/30">
                        {tag}
                      </span>
                    ))}
                </div>

                {/* Mobile-only Arrow */}
                <div className="md:hidden absolute top-4 right-4 text-green-800">
                   <ArrowRight size={16} />
                </div>
              </article>
            </Link>

            {/* 2. "View Mode" Button (Outside the box) */}
            {/* Only renders if gallery items exist */}
            {p.gallery && p.gallery.length > 0 ? (
              <button
                onClick={() => setSelectedProblemId(p.id)}
                className="w-14 md:w-24 border border-green-900/30 bg-black hover:bg-green-900/20 hover:border-green-500 text-green-800 hover:text-green-400 transition-all flex flex-col items-center justify-center gap-1 group/btn"
                title="Open Gallery Preview"
              >
                <MonitorPlay size={20} className="group-hover/btn:scale-110 transition-transform"/>
                <span className="hidden md:block text-[9px] font-bold uppercase tracking-widest">View</span>
              </button>
            ) : (
              // Empty placeholder to keep alignment if no gallery
              <div className="w-14 md:w-24 border border-green-900/10 bg-black/50 opacity-30 flex flex-col items-center justify-center">
                 <span className="text-[9px] text-green-900">NO_DATA</span>
              </div>
            )}
            
          </div>
        ))}
      </div>

      {/* --- Gallery Modal Overlay --- */}
      {selectedProblem && selectedProblem.gallery && (
        <GalleryModal 
          items={selectedProblem.gallery} 
          onClose={() => setSelectedProblemId(null)} 
        />
      )}


      {/* --- System Backlog (Idea Dump) --- */}
      <section className="border-t border-green-900/50 pt-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-green-400 flex items-center gap-3">
            <Loader2 size={20} className="animate-spin" /> 
            System Backlog / Idea Dump
          </h2>
          <span className="text-xs text-green-700 font-mono uppercase border border-green-900 px-2 py-1 rounded">
             Status: Compiling
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {UPCOMING_IDEAS.map((idea, idx) => (
            <div key={idx} className="border border-green-900/30 bg-green-950/5 p-6 relative flex flex-col h-full hover:border-green-700 transition-colors">
              <div className="absolute top-4 right-4 text-[9px] font-bold uppercase tracking-widest text-green-800 border border-green-900/50 px-1.5 py-0.5">
                {idea.status}
              </div>

              <h3 className="text-lg font-bold text-green-300 mb-3 flex items-center gap-2">
                {idea.title}
              </h3>
              
              <p className="text-xs text-zinc-500 leading-relaxed mb-6 flex-grow">
                {idea.desc}
              </p>

              <div className="mt-auto">
                 <div className="flex flex-wrap gap-2 mb-4">
                    {idea.tags.map(tag => (
                      <span key={tag} className="text-[9px] text-green-700 bg-green-900/10 px-1">#{tag}</span>
                    ))}
                 </div>
                 <div className="w-full bg-green-900/20 h-1 rounded-full overflow-hidden">
                    <div 
                      className="bg-green-700 h-full w-1/3 animate-pulse" 
                      style={{ width: idea.status === 'DEVELOPMENT' ? '60%' : '20%' }}
                    ></div>
                 </div>
              </div>
            </div>
          ))}

          {/* Placeholder */}
          <div className="border border-green-900/20 border-dashed p-6 flex flex-col items-center justify-center text-center gap-2 opacity-50 hover:opacity-100 hover:border-green-500 transition-all cursor-not-allowed">
             <Plus size={32} className="text-green-800" />
             <span className="text-xs uppercase tracking-widest text-green-800">Initialize New Process</span>
          </div>
        </div>
      </section>

    </div>
  );
}