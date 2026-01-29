// import Link from "next/link";
// import { problems } from "@/content/problems";
// import ProblemCard from "@/components/ProblemCard";
// import { ArrowRight, MapPin, Briefcase } from "lucide-react";

// export default function Home() {
//   // Select only the first 3 items
//   const featuredProblems = problems.slice(0, 3);

//   return (
//     <div className="relative">
//       {/* Subtle Background Pattern */}
//       <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

//       <div className="space-y-24 py-12">
//         {/* Hero Section */}
//         <section className="max-w-3xl space-y-8">
          
//           {/* Status & Employment */}
//           <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
//             {/* Open to Work Badge */}
//             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-100 text-green-700 text-xs font-medium w-fit">
//               <span className="relative flex h-2 w-2">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
//               </span>
//               Open for SDE Roles
//             </div>

//             <span className="hidden sm:block text-neutral-300">|</span>

//             {/* Current Role */}
//             <div className="flex items-center gap-2 text-sm font-medium text-neutral-600">
//               <Briefcase size={14} className="text-neutral-400" />
//               <span>
//                 Analyst @ Deloitte <span className="text-neutral-400 font-normal">(Client: Caterpillar)</span>
//               </span>
//             </div>
//           </div>

//           <div className="space-y-4">
//             <h1 className="text-5xl font-extrabold tracking-tight text-neutral-900 sm:text-6xl">
//               Arpit Pandey
//             </h1>
//             <p className="text-xl text-neutral-500 leading-relaxed max-w-2xl">
//               Software Development Engineer. I build systems that work—from production-grade analytics platforms to distributed event architectures.
//             </p>
//           </div>
          
//           <div className="flex flex-wrap gap-4 pt-2">
//             <Link 
//               href="/problems" 
//               className="bg-neutral-900 text-white px-6 py-3 text-sm font-medium rounded-sm hover:bg-black transition-all flex items-center gap-2"
//             >
//               Browse Problems <ArrowRight size={16} />
//             </Link>
//             <Link 
//               href="/contact" 
//               className="bg-white border border-neutral-200 px-6 py-3 text-sm font-medium rounded-sm hover:border-black hover:bg-neutral-50 transition-all text-neutral-700"
//             >
//               Contact Me
//             </Link>
//           </div>

//           <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono pt-4">
//             <MapPin size={12} />
//             BENGALURU, INDIA
//           </div>
//         </section>

//         {/* Featured Problems Section */}
//         <section>
//           <div className="flex items-end justify-between mb-8 border-b border-neutral-200 pb-4">
//             <div>
//               <h2 className="text-xl font-bold tracking-tight">Featured Work</h2>
//               <p className="text-sm text-neutral-500 mt-1">Selected engineering case studies.</p>
//             </div>
//             <Link 
//               href="/problems" 
//               className="text-sm font-medium text-neutral-600 hover:text-black flex items-center gap-1 transition-colors group"
//             >
//               View Archive ({problems.length}) 
//               <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform"/>
//             </Link>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {featuredProblems.map((p) => (
//               <ProblemCard key={p.id} problem={p} />
//             ))}
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// }

import Link from "next/link";
import { problems } from "@/content/problems";
import ProblemCard from "@/components/ProblemCard";
import IntroStack from "@/components/IntroStack"; // <--- Import the overlay
import { ArrowRight, MapPin, Briefcase } from "lucide-react";

export default function Home() {
  const featuredProblems = problems.slice(0, 3);

  return (
    <div className="relative min-h-screen">
      
      {/* The 3D Overlay Stack */}
      <IntroStack />

      {/* --- Main Website Content (Visible underneath/after) --- */}
      <div className="relative z-0 space-y-24 py-12">
        
        {/* Hero Section */}
        <section className="max-w-3xl space-y-8 animate-in fade-in duration-1000 slide-in-from-bottom-4">
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-100 text-green-700 text-xs font-medium w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Open for SDE Roles
            </div>
            <span className="hidden sm:block text-neutral-300">|</span>
            <div className="flex items-center gap-2 text-sm font-medium text-neutral-600">
              <Briefcase size={14} className="text-neutral-400" />
              <span>Analyst @ Deloitte <span className="text-neutral-400 font-normal">(Client: Caterpillar)</span></span>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl font-extrabold tracking-tight text-neutral-900 sm:text-6xl">
              Arpit Pandey
            </h1>
            <p className="text-xl text-neutral-500 leading-relaxed max-w-2xl">
              Software Development Engineer. I build systems that work—from production-grade analytics platforms to distributed event architectures.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 pt-2">
            <Link href="/problems" className="bg-neutral-900 text-white px-6 py-3 text-sm font-medium rounded-sm hover:bg-black transition-all flex items-center gap-2">
              Browse Problems <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="bg-white border border-neutral-200 px-6 py-3 text-sm font-medium rounded-sm hover:border-black hover:bg-neutral-50 transition-all text-neutral-700">
              Contact Me
            </Link>
          </div>

          <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono pt-4">
            <MapPin size={12} /> BENGALURU, INDIA
          </div>
        </section>

        {/* Featured Problems Section */}
        <section>
          <div className="flex items-end justify-between mb-8 border-b border-neutral-200 pb-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight">Featured Work</h2>
              <p className="text-sm text-neutral-500 mt-1">Selected engineering case studies.</p>
            </div>
            <Link href="/problems" className="text-sm font-medium text-neutral-600 hover:text-black flex items-center gap-1 transition-colors group">
              View Archive ({problems.length}) <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform"/>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProblems.map((p) => (
              <ProblemCard key={p.id} problem={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}