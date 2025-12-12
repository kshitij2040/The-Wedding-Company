import React from 'react';

interface MascotProps {
  isVisible: boolean;
}

export default function Mascot({ isVisible }: MascotProps) {
  if (!isVisible) return null;

  return (
    <div className="absolute bottom-0 left-8 z-20 hidden md:block">
      <div className="relative">
        {/* Speech bubble */}
        <img 
          src="/bol.svg" 
          alt="Speech bubble" 
          className="absolute -top-5 right-26"
        />
        
        {/* Cat paw */}
       
          <img 
            src="/catpaw.gif" 
            alt="Cat paw animation" 
            width="150" 
            height="150"
            className="object-contain"
          />
  
      </div>
    </div>
  );
}
