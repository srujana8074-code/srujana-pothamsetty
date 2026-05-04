import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, RotateCcw, Play } from "lucide-react";

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const MIN_SPEED = 60;
const SPEED_INCREMENT = 2;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood([{ x: 10, y: 10 }]));
    setDirection({ x: 0, y: -1 });
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "w":
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case "ArrowDown":
        case "s":
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case "ArrowLeft":
        case "a":
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case "ArrowRight":
        case "d":
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case " ":
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction]);

  const update = useCallback((time: number) => {
    if (isGameOver || isPaused) return;

    if (time - lastUpdateRef.current < speed) {
      gameLoopRef.current = requestAnimationFrame(update);
      return;
    }

    lastUpdateRef.current = time;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Collision check
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food check
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(prev => prev + 10);
        setFood(generateFood(newSnake));
        setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });

    gameLoopRef.current = requestAnimationFrame(update);
  }, [direction, food, isGameOver, isPaused, speed, generateFood]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(update);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [update]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  // Drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines subtly
    ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    ctx.shadowBlur = 10;
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? "#10b981" : `rgba(16, 185, 129, ${0.8 - index / snake.length})`;
      ctx.shadowColor = "#10b981";
      
      const padding = 2;
      ctx.fillRect(
        segment.x * cellSize + padding,
        segment.y * cellSize + padding,
        cellSize - padding * 2,
        cellSize - padding * 2
      );
    });

    // Draw food
    ctx.fillStyle = "#ef4444";
    ctx.shadowColor = "#ef4444";
    ctx.shadowBlur = 15;
    ctx.beginPath();
    const centerX = food.x * cellSize + cellSize / 2;
    const centerY = food.y * cellSize + cellSize / 2;
    ctx.arc(centerX, centerY, (cellSize / 2) - 4, 0, Math.PI * 2);
    ctx.fill();

    // Reset shadow for next frame
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md mx-auto">
      <div className="flex justify-between w-full px-4 font-mono">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-white/40">Current Score</span>
          <span className="text-2xl font-bold font-mono tracking-wider text-emerald-400">{score.toString().padStart(6, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-white/40">High Score</span>
          <span className="text-2xl font-bold font-mono tracking-wider text-cyan-400">{highScore.toString().padStart(6, '0')}</span>
        </div>
      </div>

      <div className="relative group w-full">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="relative rounded-2xl border border-white/10 bg-black shadow-2xl transition-all duration-300 group-hover:border-emerald-500/30"
          style={{ width: "100%", aspectRatio: "1/1" }}
        />

        <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none">
          <div className="px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/20 backdrop-blur-md">
            <span className="text-[8px] text-emerald-400 uppercase tracking-[0.2em] font-bold">Level {Math.floor(score/50) + 1}</span>
          </div>
        </div>

        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-2xl backdrop-blur-md"
            >
              <div className="text-center px-8 py-10 glass-panel rounded-3xl border border-white/10 max-w-xs w-full shadow-2xl animate-in fade-in zoom-in duration-300">
                {isGameOver ? (
                  <>
                    <Trophy className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold mb-2 neon-text-emerald">Game Over</h2>
                    <p className="text-white/60 mb-6 font-mono text-xs uppercase tracking-widest">Final: {score.toString().padStart(6, '0')}</p>
                    <button
                      onClick={resetGame}
                      className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-gradient-to-r from-emerald-500 to-cyan-600 hover:scale-105 transition-all text-white rounded-xl shadow-lg shadow-emerald-500/20 font-semibold"
                    >
                      <RotateCcw className="w-5 h-5" />
                      Restart Pulse
                    </button>
                  </>
                ) : (
                  <>
                    <Play className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                    <h2 className="text-3xl font-black italic tracking-widest neon-text-cyan uppercase">Paused</h2>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest mb-8">System standby mode</p>
                    <button
                      onClick={() => setIsPaused(false)}
                      className="w-full py-4 px-6 bg-white text-black rounded-xl hover:scale-105 transition-all font-bold tracking-widest uppercase text-sm"
                    >
                      Resume
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-center text-white/20 font-mono text-[9px] uppercase tracking-[0.4em] mt-2 flex items-center gap-4">
        <span>WASD / Arrows</span>
        <span className="w-1 h-1 rounded-full bg-white/20" />
        <span>Space to pause</span>
      </div>
    </div>
  );
}
