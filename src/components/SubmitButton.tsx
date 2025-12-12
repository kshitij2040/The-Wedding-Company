import React from 'react';

interface SubmitButtonProps {
  onSubmit: () => void;
  disabled?: boolean;
}

export default function SubmitButton({ onSubmit, disabled = false }: SubmitButtonProps) {
  return (
    <div className="flex justify-center mt-8">
      <button
        onClick={onSubmit}
        disabled={disabled}
        className={`px-12 py-4 rounded-2xl text-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg ${
          disabled
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-[#d4f1f9] hover:bg-[#b8e6f5] text-[#15313d]'
        }`}
      >
        Submit
      </button>
    </div>
  );
}
