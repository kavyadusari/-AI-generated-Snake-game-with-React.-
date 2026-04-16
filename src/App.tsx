import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 overflow-hidden relative">
      {/* Ambient Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-green-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-cyan-500/5 rounded-full blur-[100px]" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay" />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <main className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center gap-12">
        {/* Header Section */}
        <motion.header 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/50 border border-zinc-800 backdrop-blur-md">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-zinc-400">System Online v4.0.2</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter italic uppercase leading-none">
            Neon <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-cyan-400 to-pink-500 drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]">Rhythm</span>
          </h1>
          <p className="text-zinc-500 font-mono text-xs uppercase tracking-[0.4em]">Retro-Futuristic Arcade Interface</p>
        </motion.header>

        {/* Main Content Grid */}
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Info/Stats (Hidden on mobile for focus) */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="hidden lg:flex lg:col-span-3 flex-col gap-6"
          >
            <div className="p-6 rounded-3xl bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-500">System Status</h3>
              <div className="space-y-3">
                {[
                  { label: 'CPU Load', val: '24%', color: 'bg-green-500' },
                  { label: 'Neural Link', val: 'Stable', color: 'bg-cyan-500' },
                  { label: 'Audio Buffer', val: 'Optimal', color: 'bg-pink-500' }
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-white">{item.val}</span>
                      <div className={`w-1 h-1 rounded-full ${item.color}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-500">Controls</h3>
              <div className="space-y-2 text-[10px] font-mono text-zinc-400 uppercase">
                <div className="flex justify-between"><span>Move</span> <span className="text-white">Arrows</span></div>
                <div className="flex justify-between"><span>Pause</span> <span className="text-white">Space</span></div>
                <div className="flex justify-between"><span>Restart</span> <span className="text-white">Space</span></div>
              </div>
            </div>
          </motion.div>

          {/* Center: Snake Game */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-6 flex justify-center"
          >
            <SnakeGame />
          </motion.div>

          {/* Right Side: Music Player */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 flex justify-center"
          >
            <MusicPlayer />
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-zinc-800/50 w-full max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 font-mono text-[10px] uppercase tracking-widest">
          <p>© 2026 Neon Rhythm Systems. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cyan-400 transition-colors">Documentation</a>
            <a href="#" className="hover:text-pink-400 transition-colors">Privacy Protocol</a>
            <a href="#" className="hover:text-green-400 transition-colors">Source Code</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
