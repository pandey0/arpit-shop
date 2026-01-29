
// "use client";

// import Link from "next/link";
// import { Activity, Server, Database, Cpu, Terminal, Clock, ShieldCheck, ArrowUpRight } from "lucide-react";
// import { problems } from "@/content/problems";
// import IntroStack from "@/components/IntroStack";

// export default function DashboardHome() {
//   return (
//     <div className="min-h-screen text-green-500 font-mono">
      
//       {/* THE OVERLAY (Runs on load) */}
//       <IntroStack />

//       <div className="space-y-8">
        
//         {/* --- Header: System Status --- */}
//         <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-green-900/50 pb-6 gap-6">
//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
//               <Terminal size={24} className="text-green-500"/> 
//               ARPIT_MAIN_NODE <span className="text-green-500 animate-pulse text-[10px]">● ONLINE</span>
//             </h1>
//             <p className="text-xs text-green-800 mt-2 uppercase tracking-widest">
//               System Architecture & Production Engineering
//             </p>
//           </div>
          
//           <div className="grid grid-cols-3 gap-8 text-[10px] md:text-xs border-t md:border-t-0 border-green-900/50 pt-4 md:pt-0 w-full md:w-auto">
//             <div className="flex flex-col">
//               <span className="text-green-800 uppercase mb-1">Uptime</span>
//               <span className="text-green-400">99.99%</span>
//             </div>
//             <div className="flex flex-col">
//               <span className="text-green-800 uppercase mb-1">Region</span>
//               <span className="text-green-400">ap-south-1</span>
//             </div>
//             <div className="flex flex-col">
//               <span className="text-green-800 uppercase mb-1">Status</span>
//               <span className="text-green-400 flex items-center gap-1">
//                  ACTIVE <Activity size={10} />
//               </span>
//             </div>
//           </div>
//         </header>

//         {/* --- Main Grid Layout --- */}
//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

//           {/* LEFT COL: Sidebar Stats */}
//           <div className="lg:col-span-1 space-y-6">
            
//             {/* Widget: Bio / Kernel Info */}
//             <div className="border border-green-900 bg-green-950/10 p-5 rounded-sm relative overflow-hidden">
//               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-transparent opacity-50"></div>
//               <h3 className="text-xs text-green-700 uppercase mb-4 flex items-center gap-2">
//                 <Cpu size={14} /> Kernel Info
//               </h3>
//               <p className="text-sm text-green-400/90 leading-relaxed mb-6">
//                 Specializing in distributed backend systems, real-time architectures, and fault-tolerant APIs.
//               </p>
//               <div className="grid grid-cols-2 gap-2">
//                  <Link href="/contact" className="bg-green-900/20 hover:bg-green-500 hover:text-black text-center py-2 text-[10px] border border-green-800 transition-all uppercase tracking-wider">
//                    Ping_User
//                  </Link>
//                  <Link href="/about" className="bg-transparent hover:bg-green-900/20 text-center py-2 text-[10px] border border-green-800 transition-all uppercase tracking-wider text-green-600">
//                    Sys_Logs
//                  </Link>
//               </div>
//             </div>

//             {/* Widget: Resources */}
//             <div className="border border-green-900 bg-green-950/10 p-5 rounded-sm">
//               <h3 className="text-xs text-green-700 uppercase mb-4 flex items-center gap-2">
//                 <Database size={14} /> Memory Allocation
//               </h3>
//               <div className="space-y-4">
//                 {[
//                   { name: "Frontend / React", load: 85 },
//                   { name: "Backend / Node", load: 92 },
//                   { name: "Distributed Sys", load: 78 },
//                 ].map(skill => (
//                   <div key={skill.name}>
//                     <div className="flex justify-between text-[10px] uppercase mb-1 text-green-600 font-bold">
//                       <span>{skill.name}</span>
//                       <span>{skill.load}%</span>
//                     </div>
//                     <div className="w-full bg-green-900/20 h-1">
//                       <div className="bg-green-600 h-full shadow-[0_0_10px_rgba(22,163,74,0.5)]" style={{ width: `${skill.load}%` }}></div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//           </div>

//           {/* RIGHT COL: Projects (Microservices) */}
//           <div className="lg:col-span-3">
//             <div className="flex justify-between items-center mb-4 border-b border-green-900/30 pb-2">
//                <h2 className="text-xs font-bold text-green-400 uppercase tracking-widest flex items-center gap-2">
//                  <Server size={14} /> Active Services
//                </h2>
//                <span className="text-[10px] text-green-800 animate-pulse">LIVE MONITORING</span>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {problems.map((p) => (
//                 <Link key={p.id} href={p.href} className="group block h-full">
//                   <div className="h-full border border-green-900/60 bg-black hover:bg-green-900/10 hover:border-green-500 transition-all p-6 relative overflow-hidden flex flex-col">
                    
//                     {/* Corner Accent */}
//                     <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-green-800 group-hover:border-green-400 transition-colors"></div>

//                     <div className="flex justify-between items-start mb-4">
//                        <div className="text-green-800 group-hover:text-green-400 transition-colors">
//                           {p.category === "Realtime & AI Product" ? <Activity size={24}/> : <ShieldCheck size={24}/>}
//                        </div>
//                        <div className="flex items-center gap-2">
//                           <span className="text-[9px] text-green-800 uppercase border border-green-900 px-1">v1.0.2</span>
//                           <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_5px_rgba(34,197,94,0.8)]"></div>
//                        </div>
//                     </div>

//                     <h3 className="text-lg font-bold text-green-100 mb-2 group-hover:text-green-400 font-mono tracking-tight">
//                       {p.title}
//                     </h3>
                    
//                     <p className="text-xs text-green-600/80 leading-relaxed mb-6 flex-grow font-sans">
//                       {p.description}
//                     </p>

//                     <div className="flex items-end justify-between mt-auto pt-4 border-t border-green-900/30">
//                       <div className="flex flex-wrap gap-2">
//                         {p.tags.slice(0, 2).map(tag => (
//                           <span key={tag} className="text-[9px] text-green-700 font-mono">
//                             #{tag}
//                           </span>
//                         ))}
//                       </div>
//                       <ArrowUpRight size={14} className="text-green-800 group-hover:text-green-400 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all"/>
//                     </div>

//                   </div>
//                 </Link>
//               ))}
              
//               {/* "Deployment" Placeholder */}
//               <div className="border border-green-900/30 border-dashed bg-transparent p-6 flex flex-col items-center justify-center text-green-800 gap-3 hover:border-green-600 hover:text-green-500 transition-all cursor-pointer min-h-[200px]">
//                 <Clock size={32} />
//                 <span className="text-xs uppercase tracking-widest text-center">
//                   Incoming Deployment...<br/>
//                   <span className="text-[10px] opacity-50">ETA: Q3 2026</span>
//                 </span>
//               </div>

//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import Link from "next/link";
import { Activity, Server, Database, Cpu, Terminal, Clock, ShieldCheck, ArrowUpRight, FolderOpen, FileText, User } from "lucide-react";
import { problems } from "@/content/problems";
import IntroStack from "@/components/IntroStack";

export default function DashboardHome() {
  // Show only first 4 items on dashboard, rest in archive
  const featuredProblems = problems.slice(0, 4);

  return (
    <div className="min-h-screen text-green-500 font-mono">
      
      {/* THE OVERLAY (Runs only once per session) */}
      <IntroStack />

      <div className="space-y-8">
        
        {/* --- Header: System Status --- */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-green-900/50 pb-6 gap-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
              <Terminal size={24} className="text-green-500"/> 
              ARPIT_MAIN_NODE <span className="text-green-500 animate-pulse text-[10px]">● ONLINE</span>
            </h1>
            <p className="text-xs text-green-800 mt-2 uppercase tracking-widest">
              System Architecture & Production Engineering
            </p>
          </div>
          
          <div className="grid grid-cols-3 gap-8 text-[10px] md:text-xs border-t md:border-t-0 border-green-900/50 pt-4 md:pt-0 w-full md:w-auto">
            <div className="flex flex-col">
              <span className="text-green-800 uppercase mb-1">Uptime</span>
              <span className="text-green-400">99.99%</span>
            </div>
            <div className="flex flex-col">
              <span className="text-green-800 uppercase mb-1">Region</span>
              <span className="text-green-400">ap-south-1</span>
            </div>
            <div className="flex flex-col">
              <span className="text-green-800 uppercase mb-1">Status</span>
              <span className="text-green-400 flex items-center gap-1">
                 ACTIVE <Activity size={10} />
              </span>
            </div>
          </div>
        </header>

        {/* --- Main Grid Layout --- */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* LEFT COL: Sidebar Stats & Navigation */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Widget: Bio / Kernel Info (NAVIGATION HUB) */}
            <div className="border border-green-900 bg-green-950/10 p-5 rounded-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-transparent opacity-50"></div>
              
              <h3 className="text-xs text-green-700 uppercase mb-4 flex items-center gap-2">
                <Cpu size={14} /> Kernel Info
              </h3>
              
              <p className="text-sm text-green-400/90 leading-relaxed mb-6">
                Specializing in distributed backend systems, real-time architectures, and fault-tolerant APIs.
              </p>
              
              {/* --- NAVIGATION MENU --- */}
              <div className="space-y-2">
                 <Link href="/problems" className="block bg-green-900/20 hover:bg-green-500 hover:text-black text-center py-2 text-[10px] border border-green-800 transition-all uppercase tracking-wider flex items-center justify-center gap-2 group">
                   <FolderOpen size={12} />
                   <span>Access_Archive</span>
                   <span className="text-green-600 group-hover:text-black">({problems.length})</span>
                 </Link>

                 <div className="grid grid-cols-2 gap-2">
                    <Link href="/about" className="bg-transparent hover:bg-green-900/20 text-center py-2 text-[10px] border border-green-800 transition-all uppercase tracking-wider text-green-600 flex items-center justify-center gap-1">
                      <FileText size={12} /> Logs
                    </Link>
                    <Link href="/contact" className="bg-transparent hover:bg-green-900/20 text-center py-2 text-[10px] border border-green-800 transition-all uppercase tracking-wider text-green-600 flex items-center justify-center gap-1">
                      <User size={12} /> Ping
                    </Link>
                 </div>
              </div>
            </div>

            {/* Widget: Resources */}
            <div className="border border-green-900 bg-green-950/10 p-5 rounded-sm">
              <h3 className="text-xs text-green-700 uppercase mb-4 flex items-center gap-2">
                <Database size={14} /> Memory Allocation
              </h3>
              <div className="space-y-4">
                {[
                  { name: "Frontend / React", load: 85 },
                  { name: "Backend / Node", load: 92 },
                  { name: "Distributed Sys", load: 78 },
                ].map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-[10px] uppercase mb-1 text-green-600 font-bold">
                      <span>{skill.name}</span>
                      <span>{skill.load}%</span>
                    </div>
                    <div className="w-full bg-green-900/20 h-1">
                      <div className="bg-green-600 h-full shadow-[0_0_10px_rgba(22,163,74,0.5)]" style={{ width: `${skill.load}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COL: Projects (Microservices) */}
          <div className="lg:col-span-3">
            
            {/* Header with Archive Link */}
            <div className="flex justify-between items-center mb-4 border-b border-green-900/30 pb-2">
               <h2 className="text-xs font-bold text-green-400 uppercase tracking-widest flex items-center gap-2">
                 <Server size={14} /> Active Services
               </h2>
               
               <Link 
                 href="/problems" 
                 className="text-[10px] text-green-700 hover:text-green-400 uppercase tracking-widest flex items-center gap-1 transition-colors"
               >
                 [VIEW_FULL_ARCHIVE] <ArrowUpRight size={10} />
               </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {featuredProblems.map((p) => (
                <Link key={p.id} href={p.href} className="group block h-full">
                  <div className="h-full border border-green-900/60 bg-black hover:bg-green-900/10 hover:border-green-500 transition-all p-6 relative overflow-hidden flex flex-col">
                    
                    {/* Corner Accent */}
                    <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-green-800 group-hover:border-green-400 transition-colors"></div>

                    <div className="flex justify-between items-start mb-4">
                       <div className="text-green-800 group-hover:text-green-400 transition-colors">
                          {p.category === "Realtime & AI Product" ? <Activity size={24}/> : <ShieldCheck size={24}/>}
                       </div>
                       <div className="flex items-center gap-2">
                          <span className="text-[9px] text-green-800 uppercase border border-green-900 px-1">v1.0.2</span>
                          <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_5px_rgba(34,197,94,0.8)]"></div>
                       </div>
                    </div>

                    <h3 className="text-lg font-bold text-green-100 mb-2 group-hover:text-green-400 font-mono tracking-tight">
                      {p.title}
                    </h3>
                    
                    <p className="text-xs text-green-600/80 leading-relaxed mb-6 flex-grow font-sans">
                      {p.description}
                    </p>

                    <div className="flex items-end justify-between mt-auto pt-4 border-t border-green-900/30">
                      <div className="flex flex-wrap gap-2">
                        {p.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="text-[9px] text-green-700 font-mono">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <ArrowUpRight size={14} className="text-green-800 group-hover:text-green-400 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all"/>
                    </div>

                  </div>
                </Link>
              ))}
              
              {/* "Archive" Placeholder Card (Acts as a button to see more) */}
              <Link href="/problems" className="border border-green-900/30 border-dashed bg-transparent p-6 flex flex-col items-center justify-center text-green-800 gap-3 hover:border-green-600 hover:text-green-500 hover:bg-green-900/5 transition-all cursor-pointer min-h-[200px] group">
                <FolderOpen size={32} className="group-hover:scale-110 transition-transform" />
                <span className="text-xs uppercase tracking-widest text-center">
                  Access Full Database<br/>
                  <span className="text-[10px] opacity-50">View all {problems.length} projects</span>
                </span>
              </Link>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}