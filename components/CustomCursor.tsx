
import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';

const CustomCursor: React.FC<{ theme: string }> = ({ theme }) => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [trail, setTrail] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      // Add trail for romantic mode
      if (theme === 'romantic') {
        const id = Date.now() + Math.random();
        setTrail(prev => [...prev.slice(-10), { id, x: e.clientX, y: e.clientY }]);
      }
    };

    const handleClick = (e: MouseEvent) => {
      const id = Date.now();
      setRipples((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 1000);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleClick);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleClick);
    };
  }, [theme]);

  const cursorColor = theme === 'romantic' ? '#ffffff' : (theme === 'dark' ? '#A80301' : '#000000');
  const glowColor = theme === 'romantic' ? 'rgba(255,182,193,0.5)' : 'rgba(168,3,1,0.3)';

  return (
    <>
      <AnimatePresence>
        {trail.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: 0, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9998]"
            style={{
              x: t.x,
              y: t.y,
              translateX: '-50%',
              translateY: '-50%',
              backgroundColor: cursorColor,
            }}
          />
        ))}
      </AnimatePresence>

      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] flex items-center justify-center border-2"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: cursorColor,
          backgroundColor: theme === 'romantic' ? 'rgba(255,255,255,0.1)' : 'transparent',
          boxShadow: `0 0 20px ${glowColor}`,
        }}
      >
        <motion.div 
          animate={theme === 'romantic' ? { scale: [1, 1.3, 1] } : {}}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-[12px] flex items-center justify-center"
          style={{ color: cursorColor }}
        >
          ❤
        </motion.div>
      </motion.div>
      
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 6, opacity: 0 }}
          className="fixed top-0 left-0 w-8 h-8 border rounded-full pointer-events-none z-[9997]"
          style={{
            left: ripple.x - 16,
            top: ripple.y - 16,
            borderColor: cursorColor,
          }}
        />
      ))}
    </>
  );
};

export default CustomCursor;
