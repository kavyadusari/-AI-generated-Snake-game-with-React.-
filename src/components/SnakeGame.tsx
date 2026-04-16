import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };
const GAME_SPEED = 100;

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [nextDirection, setNextDirection] = useState<Point>(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setNextDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setGameStarted(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setNextDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setNextDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setNextDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setNextDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (gameStarted && !isGameOver) setIsPaused((prev) => !prev);
          else if (!gameStarted || isGameOver) resetGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameStarted, isGameOver]);

  useEffect(() => {
    if (isPaused || isGameOver || !gameStarted) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: (head.x + nextDirection.x + GRID_SIZE) % GRID_SIZE,
          y: (head.y + nextDirection.y + GRID_SIZE) % GRID_SIZE,
        };

        // Check collision with self
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];
        setDirection(nextDirection);

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameInterval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameInterval);
  }, [nextDirection, food, isPaused, isGameOver, gameStarted, generateFood, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#09090b'; // zinc-950
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (subtle)
    ctx.strokeStyle = 'rgba(34, 197, 94, 0.05)';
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

    // Draw food
    ctx.fillStyle = '#ec4899'; // pink-500
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ec4899';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 2.5,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#22c55e' : '#166534'; // green-500 : green-800
      
      if (isHead) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#22c55e';
      }

      ctx.fillRect(
        segment.x * cellSize + 1,
        segment.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2
      );
      ctx.shadowBlur = 0;
    });
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] px-4 py-2 bg-zinc-900/50 rounded-xl border border-zinc-800 backdrop-blur-sm">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">Score</span>
          <span className="text-2xl font-bold text-green-500 font-mono drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">High Score</span>
          <span className="text-2xl font-bold text-pink-500 font-mono drop-shadow-[0_0_8px_rgba(236,72,153,0.5)]">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-pink-500 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="relative bg-zinc-950 rounded-lg border border-zinc-800 shadow-2xl"
        />

        <AnimatePresence>
          {(!gameStarted || isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-lg"
            >
              <div className="text-center p-8">
                {isGameOver ? (
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="space-y-4"
                  >
                    <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">
                      Game <span className="text-pink-500">Over</span>
                    </h2>
                    <p className="text-zinc-400 font-mono text-sm">Final Score: {score}</p>
                    <Button
                      onClick={resetGame}
                      className="bg-pink-600 hover:bg-pink-500 text-white font-bold px-8 py-6 rounded-full shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-all hover:scale-105"
                    >
                      <RotateCcw className="mr-2 h-5 w-5" /> Try Again
                    </Button>
                  </motion.div>
                ) : !gameStarted ? (
                  <div className="space-y-6">
                    <h2 className="text-5xl font-black text-white uppercase tracking-tighter italic">
                      Neon <span className="text-green-500">Snake</span>
                    </h2>
                    <p className="text-zinc-400 font-mono text-xs uppercase tracking-[0.2em]">Use arrows to move • Space to start</p>
                    <Button
                      onClick={resetGame}
                      className="bg-green-600 hover:bg-green-500 text-white font-bold px-10 py-8 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all hover:scale-105 text-lg"
                    >
                      <Play className="mr-2 h-6 w-6 fill-current" /> Start Mission
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">
                      Paused
                    </h2>
                    <Button
                      onClick={() => setIsPaused(false)}
                      className="bg-zinc-100 hover:bg-white text-black font-bold px-8 py-6 rounded-full transition-all hover:scale-105"
                    >
                      <Play className="mr-2 h-5 w-5 fill-current" /> Resume
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-4">
        <div className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">System Active</span>
        </div>
        <div className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 flex items-center gap-2">
          <Trophy className="w-3 h-3 text-pink-500" />
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Rank: Novice</span>
        </div>
      </div>
    </div>
  );
};
