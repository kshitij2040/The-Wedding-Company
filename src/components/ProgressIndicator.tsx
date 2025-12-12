import React from 'react';

interface ProgressIndicatorProps {
  totalQuestions: number;
  currentQuestion: number;
}

export default function ProgressIndicator({ totalQuestions, currentQuestion }: ProgressIndicatorProps) {
  return (
    <div className="flex justify-center gap-4 mb-12">
      {Array.from({ length: totalQuestions }).map((_, index) => (
        <div
          key={index}
          className={`h-1.5 rounded-full transition-all duration-300 ${
            index <= currentQuestion 
              ? 'w-32 bg-[#15313d]' 
              : 'w-32 bg-[#e3e3e3]'
          }`}
        />
      ))}
    </div>
  );
}
