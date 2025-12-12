import React from 'react';

interface QuizContainerProps {
  children: React.ReactNode;
}

export default function QuizContainer({ children }: QuizContainerProps) {
  return (
    <div className="relative z-10 flex min-h-screen items-center justify-center p-4 md:p-8">
      <div className="w-full   max-w-330">
        <div className="relative rounded-[60px] bg-linear-to-br from-white/80 to-white/60 backdrop-blur-xl px-12 py-16 shadow-2xl min-h-150 flex flex-col border-[30px] border-transparent bg-clip-padding" style={{ background: 'linear-gradient(#f4fdff, f4fdff) padding-box, linear-gradient(to right, #d2e9f2, #9cd1e6,) border-box' }}>
            {children}
        </div>
      </div>
    </div>
  );
}
