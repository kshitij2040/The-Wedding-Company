import React from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export default function ResultsScreen({ score, totalQuestions, onRestart }: ResultsScreenProps) {
  const percentage = Math.round((score / (totalQuestions * 10)) * 100);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  React.useEffect(() => {
    const animation = animate(count, percentage, {
      duration: 2,
      ease: "easeOut"
    });

    return animation.stop;
  }, [count, percentage]);

  return (
    <div className="text-center space-y-8">
      <p className="text-lg text-[#2c5f7a] font-medium">Keep Learning!</p>
      
      <h1 className="text-4xl md:text-5xl font-serif italic text-[#2c5f7a]">
        Your Final score is
      </h1>
      
      <div className="relative">
        <motion.div className="text-9xl md:text-[12rem] font-bold text-[#2c5f7a] leading-none">
          {rounded}
        </motion.div>
        <span className="text-6xl md:text-7xl font-bold text-[#2c5f7a] absolute bottom-8 right-0">
          %
        </span>
      </div>

      <button
        onClick={onRestart}
        className="mt-8 px-10 py-4 bg-[#d4f1f9] hover:bg-[#b8e6f5] text-[#2c5f7a] rounded-2xl text-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
      >
        Start Again
      </button>
    </div>
  );
}
