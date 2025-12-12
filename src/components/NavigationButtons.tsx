import React from 'react';
import Image from 'next/image';

interface NavigationButtonsProps {
  onBack?: () => void;
  onNext?: () => void;
  showBack: boolean;
  showNext: boolean;
}

export default function NavigationButtons({ 
  onBack, 
  onNext, 
  showBack, 
  showNext 
}: NavigationButtonsProps) {
  return (
    <div className="flex justify-end gap-4 mt-8 mr-[290px]">
      <button
        onClick={showBack ? onBack : undefined}
        disabled={!showBack}
        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
          showBack 
            ? 'bg-linear-to-l from-[#c8eaf8] to-[#e2f7fe] hover:bg-[#b8e6f5] text-[#2c5f7a] shadow-sm hover:shadow-md cursor-pointer' 
            : 'bg-[#e8f4f8] text-[#a8c9d6] cursor-not-allowed'
        }`}
        aria-label="Previous question"
      >
         <Image 
            src="/arrow_backword.svg" 
            alt="Next" 
            className="w-4 h-4"
            width={24}
            height={24}
          />
      </button>
      
      <button
        onClick={showNext ? onNext : undefined}
        disabled={!showNext}
        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
          showNext 
            ? 'bg-linear-to-r from-[#c8eaf8] to-[#e2f7fe] hover:bg-[#b8e6f5] text-[#2c5f7a] shadow-sm hover:shadow-md cursor-pointer' 
            : 'bg-[#e8f4f8] text-[#a8c9d6] cursor-not-allowed'
        }`}
          aria-label="Next question"
        >
          <Image 
            src="/arrow_forward.svg" 
            alt="Next" 
            className="w-6 h-6"
            width={24}
            height={24}
          />
      </button>
    </div>
  );
}
