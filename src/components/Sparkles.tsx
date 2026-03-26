'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Sparkles() {
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    let id = 0;
    const interval = setInterval(() => {
      setSparkles(prev => [
        ...prev.slice(-20),
        { id: id++, x: Math.random() * 100, y: Math.random() * 100 }
      ]);
    }, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {sparkles.map(sparkle => (
        <motion.div
          key={sparkle.id}
          className="absolute w-1 h-1 bg-yellow-300 rounded-full"
          style={{ left: `${sparkle.x}%`, top: `${sparkle.y}%` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
          transition={{ duration: 1.5 }}
        />
      ))}
    </div>
  );
}
