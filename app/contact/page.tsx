import Link from "next/link";
import { Terminal, Mail, Linkedin, Github, Twitter, Wifi, Radio, ArrowUpRight, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <section className="max-w-4xl mx-auto space-y-12 font-mono text-green-500">
      
      {/* --- Header --- */}
      <header className="border-b border-green-900/50 pb-8 space-y-4">
        <div className="flex items-center gap-2 text-green-800 text-xs uppercase tracking-widest">
          <Radio size={12} className="animate-pulse" />
          <span>ROOT / COMMS / ESTABLISH_UPLINK</span>
        </div>
        
        <h1 className="text-3xl font-bold tracking-tight text-green-400 flex items-center gap-3">
          <Wifi size={28} className="text-green-600"/> 
          Establish Connection
        </h1>
        
        <p className="text-zinc-500 text-sm max-w-xl border-l-2 border-green-900/50 pl-4">
           STATUS: OPEN_FOR_OPPORTUNITIES<br/>
           LATENCY: &lt; 24HRS
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* --- Left Column: Direct Action --- */}
        <div className="space-y-6">
          
          {/* Email Card (The Primary Call to Action) */}
          <Link href="mailto:arpit.pandey@example.com" className="group block">
            <div className="border border-green-500/50 bg-black p-6 relative overflow-hidden transition-all hover:bg-green-900/10">
              
              <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-100 transition-opacity text-green-500">
                <Send size={24} />
              </div>

              <div className="mb-4">
                <div className="flex items-center gap-2 text-green-400 font-bold uppercase tracking-widest text-sm mb-1">
                  <Mail size={16} /> Direct_Message
                </div>
                <div className="text-[10px] text-green-800">PROTOCOL: SMTP / SECURE</div>
              </div>

              <div className="bg-green-900/10 p-3 border border-green-900/30 rounded-sm flex items-center gap-2 text-zinc-400 text-sm group-hover:text-green-300 transition-colors">
                <span className="text-green-700">$</span>
                <span className="truncate">ping arpit242002@gmail.com</span>
                <span className="w-2 h-4 bg-green-500 animate-pulse ml-auto"></span>
              </div>
            </div>
          </Link>

          {/* Availability Status */}
          <div className="border border-green-900/30 bg-green-950/5 p-6">
            <h3 className="text-xs font-bold text-green-700 uppercase tracking-widest mb-4">
              Current_Availability
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Currently active as an <strong className="text-green-500">Analyst @ Deloitte</strong>. I am open to discussing SDE roles involving backend systems, distributed architecture, or full-stack product engineering.
            </p>
          </div>

        </div>

        {/* --- Right Column: Social Nodes --- */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-green-700 uppercase tracking-widest mb-2 pl-1">
            External_Nodes
          </h3>

          {/* LinkedIn */}
          <Link 
            href="https://www.linkedin.com/in/arpit-pandey-b872b7259/" 
            target="_blank"
            className="flex items-center justify-between p-4 border border-green-900/30 bg-black hover:border-green-500 hover:bg-green-900/10 transition-all group"
          >
            <div className="flex items-center gap-3">
              <Linkedin size={20} className="text-green-800 group-hover:text-green-400 transition-colors"/>
              <div>
                <div className="text-sm font-bold text-zinc-300 group-hover:text-green-300">LinkedIn</div>
                <div className="text-[10px] text-green-800 uppercase">Professional_Net</div>
              </div>
            </div>
            <ArrowUpRight size={14} className="text-green-800 group-hover:text-green-400" />
          </Link>

          {/* GitHub */}
          <Link 
            href="https://github.com/pandey0" 
            target="_blank"
            className="flex items-center justify-between p-4 border border-green-900/30 bg-black hover:border-green-500 hover:bg-green-900/10 transition-all group"
          >
            <div className="flex items-center gap-3">
              <Github size={20} className="text-green-800 group-hover:text-green-400 transition-colors"/>
              <div>
                <div className="text-sm font-bold text-zinc-300 group-hover:text-green-300">GitHub</div>
                <div className="text-[10px] text-green-800 uppercase">Code_Repository</div>
              </div>
            </div>
            <ArrowUpRight size={14} className="text-green-800 group-hover:text-green-400" />
          </Link>

          {/* Twitter / X */}
          <Link 
            href="https://twitter.com/your-handle" 
            target="_blank"
            className="flex items-center justify-between p-4 border border-green-900/30 bg-black hover:border-green-500 hover:bg-green-900/10 transition-all group"
          >
            <div className="flex items-center gap-3">
              <Twitter size={20} className="text-green-800 group-hover:text-green-400 transition-colors"/>
              <div>
                <div className="text-sm font-bold text-zinc-300 group-hover:text-green-300">Twitter / X</div>
                <div className="text-[10px] text-green-800 uppercase">Broadcast_Feed</div>
              </div>
            </div>
            <ArrowUpRight size={14} className="text-green-800 group-hover:text-green-400" />
          </Link>

        </div>
      </div>

      {/* --- Footer Terminal Visual --- */}
      <div className="mt-12 bg-black border border-green-900/50 p-4 font-mono text-xs rounded-sm opacity-70">
        <div className="flex gap-1.5 mb-3 border-b border-green-900/30 pb-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-900/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-900/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-900/50"></div>
        </div>
        <div className="space-y-1 text-green-600">
          <p> INITIATING HANDSHAKE...</p>
          <p> ENCRYPTION: TLS_1.3</p>
          <p> WAITING FOR INPUT...</p>
          <p className="animate-pulse">_</p>
        </div>
      </div>

    </section>
  );
}