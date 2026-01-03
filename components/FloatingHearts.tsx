
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingHearts: React.FC<{ theme: string }> = ({ theme }) => {
  const [elements, setElements] = useState<{ id: number; left: string; size: number; delay: number; duration: number; type: string }[]>([]);

  useEffect(() => {
    const isRomantic = theme === 'romantic';
    const count = isRomantic ? 40 : (theme === 'dark' ? 12 : 8);
    
    const newElements = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * (isRomantic ? 30 : 20) + 10,
      delay: Math.random() * 10,
      duration: Math.random() * 15 + 10,
      type: isRomantic && Math.random() > 0.5 ? 'petal' : 'heart'
    }));
    setElements(newElements);
  }, [theme]);

  const heartColor = theme === 'romantic' ? 'rgba(255, 255, 255, 0.4)' : (theme === 'dark' ? 'rgba(168, 3, 1, 0.3)' : 'rgba(168, 3, 1, 0.2)');

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {elements.map((el) => (
          <motion.div
            key={`${el.id}-${theme}`}
            initial={{ y: '110vh', opacity: 0, rotate: 0 }}
            animate={{ 
              y: '-10vh', 
              opacity: [0, 0.6, 0.6, 0],
              rotate: [0, 180, 360],
              x: [0, (Math.random() - 0.5) * 100, 0]
            }}
            transition={{ 
              duration: el.duration, 
              repeat: Infinity, 
              delay: el.delay,
              ease: "linear"
            }}
            className="absolute flex items-center justify-center"
            style={{
              left: el.left,
              fontSize: el.size,
              color: heartColor,
              filter: theme === 'romantic' ? 'blur(1px) drop-shadow(0 0 5px rgba(255,255,255,0.3))' : 'none'
            }}
          >
            {el.type === 'heart' ? '❤' : '🌸'}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FloatingHearts;
