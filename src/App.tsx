import SnakeGame from "./components/SnakeGame";
import MusicPlayer from "./components/MusicPlayer";
import { Github, Music2, Gamepad2, Info } from "lucide-react";
import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050507] text-slate-100 font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      {/* Sleek Top Navigation */}
      <nav className="h-16 px-8 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Music2 className="w-5 h-5 text-white" />
          </div>
          <span className="font-black text-lg tracking-tighter uppercase text-emerald-400">Synth<span className="text-cyan-400">Snake</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/60 group-hover:text-emerald-400 transition-colors">Server: Active</span>
          </div>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-4">
            <Github className="w-4 h-4 text-white/40 hover:text-white transition-colors cursor-pointer" />
            <Info className="w-4 h-4 text-white/40 hover:text-white transition-colors cursor-pointer" />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col lg:flex-row p-6 gap-8 max-w-7xl mx-auto w-full">
        
        {/* Left Sidebar: Playlist/Radio */}
        <aside className="w-full lg:w-80 flex flex-col gap-8 order-2 lg:order-1">
          <MusicPlayer />
          
          {/* System Calibration Panel */}
          <section className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Diagnostic Data</h2>
            <div className="space-y-3">
              {[
                { label: "Visual Engine", value: "Optimized", color: "emerald" },
                { label: "Audio Logic", value: "Lossless", color: "cyan" },
                { label: "Control Latency", value: "0.14ms", color: "emerald" }
              ].map((stat, i) => (
                <div key={i} className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-white/30">{stat.label}</span>
                  <span className={`text-${stat.color}-400 uppercase tracking-widest`}>{stat.value}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>

        {/* Central Game Window */}
        <section className="flex-1 flex flex-col items-center justify-center order-1 lg:order-2">
          <div className="w-full max-w-2xl bg-black/40 rounded-[32px] p-2 border border-white/5 shadow-2xl relative overflow-hidden">
            {/* Grid Pattern Background */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
            <div className="bg-black rounded-[28px] overflow-hidden">
              <SnakeGame />
            </div>
          </div>
          
          <div className="mt-8 flex gap-3 flex-wrap justify-center">
            {['Retro-Futurism', 'Neural Link', 'High Frequency'].map((tag, i) => (
              <span key={i} className="px-3 py-1 rounded-full border border-white/5 bg-white/5 text-[9px] uppercase tracking-widest text-white/40 font-bold">
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Right Sidebar: Protocols */}
        <aside className="w-full lg:w-72 flex flex-col gap-6 order-3">
          <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-6">
            <div className="flex items-center gap-3">
              <Gamepad2 className="w-4 h-4 text-emerald-400" />
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">Logic Protocols</h2>
            </div>
            
            <p className="text-[11px] leading-relaxed text-white/40 font-medium italic">
              "Consume data packets to expand. Avoid collision with boundary logic. Pulse matched to frequency v1.4.2"
            </p>

            <div className="space-y-2 pt-6 border-t border-white/5">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-white/20 uppercase">Core Status</span>
                <span className="text-emerald-500 uppercase">Synchronized</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "84%" }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="h-full bg-emerald-500" 
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-3xl bg-emerald-500/5 border border-emerald-500/10 text-[10px] text-emerald-400/60 font-mono text-center">
            System pulse matched to current rhythm. 
          </div>
        </aside>
      </main>

      <footer className="h-16 flex items-center justify-center border-t border-white/5 bg-black/40 backdrop-blur-xl">
        <p className="text-[9px] uppercase tracking-[0.4em] text-white/20 font-bold">
          © 2026 SynthSnake Systems • Deep Neural Integration Active
        </p>
      </footer>
    </div>
  );
}
