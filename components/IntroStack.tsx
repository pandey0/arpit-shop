
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { ArrowRight, Terminal, Database, Briefcase, MapPin, Layers, X } from "lucide-react";
import clsx from "clsx";
import AvatarScene from "./AvatarScene"; // <--- Import the 3D Scene

// ... (Keep the CARDS array exactly as it was before) ...
const CARDS = [
  // ... Paste your CARDS array here ...
  {
    id: "intro",
    color: "bg-neutral-900 text-white",
    content: (
      <div className="h-full flex flex-col justify-between p-2">
        <div className="flex justify-between items-start">
          <Terminal size={20} className="text-neutral-500" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">01 / Identity</span>
        </div>
        <div>
          <h2 className="text-3xl font-extrabold tracking-tighter mb-2">Arpit Pandey</h2>
          <p className="text-lg text-neutral-400 font-medium">Software Development Engineer</p>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-500">
          <MapPin size={10} /> Bengaluru, India
        </div>
      </div>
    ),
  },
  {
    id: "skills",
    color: "bg-white border border-neutral-200 text-black",
    content: (
      <div className="h-full flex flex-col justify-between p-2">
        <div className="flex justify-between items-start">
          <Layers size={20} className="text-neutral-400" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">02 / Capability</span>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold leading-tight">I build systems, not just websites.</h3>
          <ul className="space-y-2 text-sm font-medium text-neutral-600">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full" /> Distributed Backends
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" /> Production Engineering
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" /> 3D & Interactive UX
            </li>
          </ul>
        </div>
        <div className="text-[10px] text-neutral-400 font-mono">Full Stack Correctness</div>
      </div>
    ),
  },
  {
    id: "status",
    color: "bg-neutral-50 border border-neutral-200 text-black",
    content: (
      <div className="h-full flex flex-col justify-between p-2">
        <div className="flex justify-between items-start">
          <Briefcase size={20} className="text-neutral-400" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">03 / Status</span>
        </div>
        <div>
          <div className="mb-4">
            <div className="text-[10px] font-mono uppercase text-neutral-400 mb-1">Current Role</div>
            <div className="font-bold text-base">Analyst @ Deloitte</div>
            <div className="text-xs text-neutral-500">Client: Caterpillar</div>
          </div>
          <div>
             <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-green-100 text-green-800 text-[10px] font-bold">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-600"></span>
              </span>
              Open for SDE Roles
            </div>
          </div>
        </div>
        <div className="text-[10px] text-neutral-400">Ready to deploy.</div>
      </div>
    ),
  },
  {
    id: "cta",
    color: "bg-black text-white",
    isCta: true,
    content: (
      <div className="h-full flex flex-col justify-center items-center text-center p-2 space-y-4">
        <Database size={40} className="text-neutral-500" />
        <h3 className="text-2xl font-bold">The Store</h3>
        <p className="text-neutral-400 text-xs max-w-[200px]">
          Explore the archive of engineering problems I have solved.
        </p>
        <div className="flex items-center gap-2 text-sm font-bold border-b border-white pb-1 mt-2">
          Enter Inventory <ArrowRight size={14} />
        </div>
      </div>
    ),
  },
];

export default function IntroStack() {
  const [cards, setCards] = useState(CARDS);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isVisible]);

  const removeCard = (id: string) => {
    setCards((prev) => prev.filter((card) => card.id !== id));
    if (cards.length <= 1) {
        setTimeout(() => setIsVisible(false), 300);
    }
  };

  const skipIntro = () => setIsVisible(false);

  if (!isVisible) return null;

  // Get the ID of the currently top-most card to trigger 3D animations
  const activeCardId = cards.length > 0 ? cards[0].id : "cta";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 backdrop-blur-xl">
      <button 
        onClick={skipIntro}
        className="absolute top-8 right-8 text-xs font-mono uppercase tracking-widest text-neutral-500 hover:text-black flex items-center gap-2 z-50"
      >
        Skip Intro <X size={14} />
      </button>

      <div className="w-full max-w-5xl px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full max-h-[600px]">
        
        {/* LEFT: 3D Scene */}
        <div className="order-1 md:order-1 w-full h-[300px] md:h-full flex items-center justify-center relative">
            <AvatarScene activeCardId={activeCardId} />
        </div>

        {/* RIGHT: Card Stack */}
        <div className="order-2 md:order-2 relative w-full h-[400px] perspective-1000 flex items-center justify-center">
          <AnimatePresence>
            {cards.map((card, index) => {
              const isFront = index === 0;
              return (
                <motion.div
                  key={card.id}
                  layoutId={card.id}
                  initial={{ scale: 0.9 + index * 0.04, y: index * -10, z: -index, opacity: 1 - index * 0.15 }}
                  animate={{ scale: 1 - index * 0.04, y: index * -15, z: -index, opacity: 1 - index * 0.15, rotateX: 0 }}
                  exit={{ x: 200, opacity: 0, rotate: 15, transition: { duration: 0.3 } }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  drag={isFront ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_e, info: PanInfo) => {
                    if (info.offset.x > 100 || info.offset.x < -100) {
                      removeCard(card.id);
                    }
                  }}
                  onClick={() => { if (isFront) removeCard(card.id); }}
                  className={clsx(
                    "absolute w-full max-w-[320px] h-[400px] rounded-xl p-6 shadow-2xl cursor-grab active:cursor-grabbing border border-neutral-200/50",
                    card.color,
                    "origin-bottom"
                  )}
                  style={{ zIndex: cards.length - index }}
                >
                  {card.content}
                  {isFront && !card.isCta && (
                    <div className="absolute bottom-4 right-4 text-[9px] opacity-40 uppercase tracking-widest font-mono pointer-events-none">
                      Swipe →
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// // components/IntroStack.tsx
// "use client";

// import { useState, useEffect } from "react";
// import { motion, AnimatePresence, PanInfo } from "framer-motion";
// import { ArrowRight, Terminal, Database, Shield, Cpu, X, Zap } from "lucide-react";
// import clsx from "clsx";

// // --- GIF Configuration ---
// const AVATAR_GIFS: Record<string, string> = {
//   intro: "/avatars/wave.gif",      
//   skills: "/avatars/laptop.gif",   
//   status: "/avatars/cool.gif",     
//   cta: "/avatars/point.gif",       
// };
// const FALLBACK_AVATAR = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMzM0eXJ2eXF1aHVwYnd5aGZ1anF6Y3A4eXJ2eXF1aHVwYnd5aGZ1YiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/QNbH5Vd171e5N9S2Xq/giphy.gif"; 

// const CARDS = [
//   {
//     id: "intro",
//     // Cyberpunk Card: Black with Green Border
//     color: "bg-black border border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.2)]",
//     content: (
//       <div className="h-full flex flex-col justify-between p-4 font-mono text-green-500">
//         <div className="flex justify-between items-start border-b border-green-900/50 pb-2">
//           <Terminal size={18} />
//           <span className="text-[10px] uppercase tracking-widest animate-pulse">ID_VERIFIED</span>
//         </div>
//         <div>
//           <h2 className="text-2xl font-bold tracking-tight mb-2 text-green-400 text-shadow-sm">Arpit Pandey</h2>
//           <p className="text-sm text-green-600/80"> ACCESS_LEVEL: SDE_ADMIN</p>
//         </div>
//         <div className="text-[10px] text-green-700">
//            LOC: 12.9716° N, 77.5946° E (BLR)
//         </div>
//       </div>
//     ),
//   },
//   {
//     id: "skills",
//     color: "bg-black border border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.2)]",
//     content: (
//       <div className="h-full flex flex-col justify-between p-4 font-mono text-green-500">
//         <div className="flex justify-between items-start border-b border-green-900/50 pb-2">
//           <Cpu size={18} />
//           <span className="text-[10px] uppercase tracking-widest">SYS_CAPABILITY</span>
//         </div>
//         <div className="space-y-4">
//           <h3 className="text-lg font-bold leading-tight">INITIALIZING SKILLS...</h3>
//           <ul className="space-y-2 text-xs text-green-600">
//             <li className="flex items-center gap-2">
//               <span className="text-green-400">[OK]</span> Distributed Systems
//             </li>
//             <li className="flex items-center gap-2">
//               <span className="text-green-400">[OK]</span> Production Engineering
//             </li>
//             <li className="flex items-center gap-2">
//               <span className="text-green-400">[OK]</span> 3D Interaction Logic
//             </li>
//           </ul>
//         </div>
//         <div className="text-[10px] text-green-800">MEM_USAGE: 128MB / OPTIMIZED</div>
//       </div>
//     ),
//   },
//   {
//     id: "status",
//     color: "bg-black border border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.2)]",
//     content: (
//       <div className="h-full flex flex-col justify-between p-4 font-mono text-green-500">
//         <div className="flex justify-between items-start border-b border-green-900/50 pb-2">
//           <Shield size={18} />
//           <span className="text-[10px] uppercase tracking-widest">CURRENT_STATUS</span>
//         </div>
//         <div>
//           <div className="mb-4">
//             <div className="text-[10px] uppercase text-green-800 mb-1">Role Assignment</div>
//             <div className="font-bold text-sm text-green-400">Analyst @ Deloitte</div>
//             <div className="text-xs text-green-700">Client: Caterpillar</div>
//           </div>
//           <div>
//              <div className="inline-flex items-center gap-2 px-2 py-1 bg-green-900/20 border border-green-500 text-green-400 text-[10px] font-bold">
//               <span className="relative flex h-1.5 w-1.5">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
//               </span>
//               OPEN_FOR_WORK
//             </div>
//           </div>
//         </div>
//         <div className="text-[10px] text-green-800">READY_TO_DEPLOY</div>
//       </div>
//     ),
//   },
//   {
//     id: "cta",
//     color: "bg-green-500 text-black", // High Contrast for Action
//     isCta: true,
//     content: (
//       <div className="h-full flex flex-col justify-center items-center text-center p-4 font-mono space-y-4">
//         <Database size={32} className="text-black/70" />
//         <h3 className="text-xl font-bold uppercase">Access Mainframe</h3>
//         <p className="text-black/60 text-xs max-w-[200px]">
//           Decrypting project archive...
//         </p>
//         <div className="flex items-center gap-2 text-xs font-bold border-b border-black pb-1 mt-2">
//           ENTER_SYSTEM <ArrowRight size={12} />
//         </div>
//       </div>
//     ),
//   },
// ];

// export default function IntroStack() {
//   const [cards, setCards] = useState(CARDS);
//   const [isVisible, setIsVisible] = useState(true);

//   useEffect(() => {
//     if (isVisible) document.body.style.overflow = "hidden";
//     else document.body.style.overflow = "unset";
//   }, [isVisible]);

//   const removeCard = (id: string) => {
//     setCards((prev) => prev.filter((card) => card.id !== id));
//     if (cards.length <= 1) setTimeout(() => setIsVisible(false), 300);
//   };

//   if (!isVisible) return null;

//   const activeCardId = cards.length > 0 ? cards[0].id : "cta";
//   const currentGif = AVATAR_GIFS[activeCardId] || FALLBACK_AVATAR;

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm">
      
//       <button 
//         onClick={() => setIsVisible(false)}
//         className="absolute top-8 right-8 text-xs font-mono uppercase tracking-widest text-green-700 hover:text-green-400 flex items-center gap-2 z-50 transition-colors"
//       >
//         [SKIP_SEQUENCE] <X size={14} />
//       </button>

//       {/* Decorative Grid Background for Overlay */}
//       <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#002200_1px,transparent_1px),linear-gradient(to_bottom,#002200_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

//       <div className="w-full max-w-4xl px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center h-full max-h-[600px] relative z-10">
        
//         {/* LEFT: GIF Avatar (Hologram Effect) */}
//         <div className="order-1 md:order-1 w-full h-[300px] md:h-full flex items-center justify-center relative">
//             <div className="relative w-64 h-64 md:w-80 md:h-80">
//                 <AnimatePresence mode="wait">
//                     <motion.div
//                         key={activeCardId}
//                         initial={{ opacity: 0, scale: 0.9 }}
//                         animate={{ opacity: 0.9, scale: 1 }}
//                         exit={{ opacity: 0, scale: 0.95 }}
//                         transition={{ duration: 0.2 }}
//                         className="relative w-full h-full"
//                     >
//                         {/* Green Filter for Hologram Look */}
//                         <div className="absolute inset-0 bg-green-500/10 mix-blend-overlay z-10 pointer-events-none rounded-full"></div>
//                         <img 
//                             src={currentGif} 
//                             alt="Avatar"
//                             className="w-full h-full object-contain drop-shadow-[0_0_25px_rgba(34,197,94,0.4)] grayscale contrast-125 sepia-0 brightness-90" 
//                         />
//                     </motion.div>
//                 </AnimatePresence>
//             </div>
//         </div>

//         {/* RIGHT: Card Stack */}
//         <div className="order-2 md:order-2 relative w-full h-[400px] perspective-1000 flex items-center justify-center">
//           <AnimatePresence>
//             {cards.map((card, index) => {
//               const isFront = index === 0;
//               return (
//                 <motion.div
//                   key={card.id}
//                   layoutId={card.id}
//                   initial={{ scale: 0.9 + index * 0.04, y: index * -10, z: -index, opacity: 1 - index * 0.15 }}
//                   animate={{ scale: 1 - index * 0.04, y: index * -15, z: -index, opacity: 1 - index * 0.15, rotateX: 0 }}
//                   exit={{ x: 200, opacity: 0, rotate: 15, transition: { duration: 0.3 } }}
//                   transition={{ type: "spring", stiffness: 200, damping: 20 }}
//                   drag={isFront ? "x" : false}
//                   dragConstraints={{ left: 0, right: 0 }}
//                   onDragEnd={(_e, info: PanInfo) => {
//                     if (info.offset.x > 100 || info.offset.x < -100) {
//                       removeCard(card.id);
//                     }
//                   }}
//                   onClick={() => { if (isFront) removeCard(card.id); }}
//                   className={clsx(
//                     "absolute w-full max-w-[320px] h-[400px] rounded-sm p-1 cursor-grab active:cursor-grabbing",
//                     card.color,
//                     "origin-bottom"
//                   )}
//                   style={{ zIndex: cards.length - index }}
//                 >
//                   {card.content}
//                 </motion.div>
//               );
//             })}
//           </AnimatePresence>
//         </div>
//       </div>
//     </div>
//   );
// }