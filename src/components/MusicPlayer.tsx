import { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const TRACKS = [
  {
    title: "Cyber City Drift",
    artist: "Neon Pulse",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=300&h=300&auto=format&fit=crop",
    color: "cyan"
  },
  {
    title: "Synthwave Dreams",
    artist: "Retro Wave",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=300&h=300&auto=format&fit=crop",
    color: "pink"
  },
  {
    title: "AI Overlord",
    artist: "Binary Heart",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=300&h=300&auto=format&fit=crop",
    color: "lime"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Playback blocked:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full max-w-sm flex flex-col gap-6">
      <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 px-2">AI Generated Radio</h2>
      
      <div className="glass-panel rounded-3xl p-5 border border-white/5 shadow-2xl space-y-6">
        <div className="flex gap-4 items-center">
          <div className="relative w-16 h-16 rounded-xl overflow-hidden shadow-lg group">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentTrackIndex}
                initial={{ opacity: 0, scale: 1.2 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                src={currentTrack.cover}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            {isPlaying && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="flex gap-0.5 items-end h-4">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: ["20%", "100%", "40%", "80%", "20%"] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
                      className="w-0.5 bg-emerald-400"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-bold text-white truncate">{currentTrack.title}</h3>
            <p className="text-[11px] text-white/40 font-mono italic">{currentTrack.artist}</p>
          </div>

          <div className={`p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20`}>
            <Music className="w-3 h-3 text-emerald-400" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-emerald-400 to-cyan-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-[8px] font-mono text-white/20 uppercase tracking-tighter">
              <span>{Math.floor((audioRef.current?.currentTime || 0) / 60)}:{(Math.floor((audioRef.current?.currentTime || 0) % 60)).toString().padStart(2, '0')}</span>
              <span>{Math.floor((audioRef.current?.duration || 0) / 60)}:{(Math.floor((audioRef.current?.duration || 0) % 60)).toString().padStart(2, '0')}</span>
            </div>
          </div>

          <div className="flex items-center justify-around">
            <button onClick={handlePrev} className="p-2 text-white/40 hover:text-white transition-colors"><SkipBack className="w-5 h-5" /></button>
            <button 
              onClick={togglePlay}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all bg-white text-black hover:scale-110 active:scale-95`}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current ml-1" />}
            </button>
            <button onClick={handleNext} className="p-2 text-white/40 hover:text-white transition-colors"><SkipForward className="w-5 h-5" /></button>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-[10px] text-white/20 uppercase tracking-widest font-mono pl-2">Queue Next</p>
        {TRACKS.map((track, i) => (
          <div 
            key={i}
            onClick={() => {
              setCurrentTrackIndex(i);
              setIsPlaying(true);
            }}
            className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
              i === currentTrackIndex 
              ? 'bg-emerald-500/10 border-emerald-500/20' 
              : 'bg-black/20 border-white/5 hover:bg-white/5'
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${i === currentTrackIndex ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-white/20'}`}>
              <Play className="w-3 h-3" />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-xs font-medium truncate ${i === currentTrackIndex ? 'text-emerald-400' : 'text-white/60'}`}>{track.title}</p>
              <p className="text-[9px] text-white/30 uppercase tracking-tighter">{track.artist}</p>
            </div>
          </div>
        ))}
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
    </div>
  );
}
