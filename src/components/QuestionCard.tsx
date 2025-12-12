import React from 'react';

interface QuestionCardProps {
  questionNumber: number;
  question: string;
  options: string[];
  selectedOption: string | null;
  onSelectOption: (option: string) => void;
}

export default function QuestionCard({
  questionNumber,
  question,
  options,
  selectedOption,
  onSelectOption,
}: QuestionCardProps) {
  return (
    <div className="space-y-4 flex flex-col items-center">
    <div className=" bg-linear-to-r from-[#c8eaf8] to-[#e2f7fe] border-2 border-[#c0efff]  w-1/2 h-[70px] rounded-xl px-5 p-6 text-center  flex items-center justify-center">
        <h2 className="text-xl md:text-2xl font-semibold text-[#15313d]">
          {questionNumber}. {question}
        </h2>
      </div>

      <div className="space-y-4 w-full flex flex-col items-center">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelectOption(option)}
            className={`w-1/2 h-[70px] rounded-xl border-2 border-[#c0efff] px-5 text-xl font-semibold transition-all duration-200 flex items-center justify-center ${
              selectedOption === option
                ? 'bg-[#c0efff] text-[#15313d] shadow-md'
                : 'bg-[#e8f7fb] text-[#15313d] hover:bg-linear-to-r hover:from-[#c8eaf8] hover:to-[#e2f7fe] hover:shadow-sm'
            }`}
          >
            {option}
          </button>
        ))}
      </div>  
    </div>
  );
}
