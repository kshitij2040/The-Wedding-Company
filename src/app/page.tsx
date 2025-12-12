'use client';

import { useState } from 'react';
import GradientBackground from '@/components/GradientBackground';
import QuizContainer from '@/components/QuizContainer';
import ProgressIndicator from '@/components/ProgressIndicator';
import QuestionCard from '@/components/QuestionCard';
import NavigationButtons from '@/components/NavigationButtons';
import SubmitButton from '@/components/SubmitButton';
import ResultsScreen from '@/components/ResultsScreen';
import Mascot from '@/components/Mascot';

interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

const questions: Question[] = [
  {
    question: 'What sound does a cat make?',
    options: ['Bhau-Bhau', 'Meow-Meow', 'Oink-Oink'],
    correctAnswer: 'Meow-Meow',
  },
  {
    question: 'What would you probably find in your fridge?',
    options: ['Shoes', 'Ice Cream', 'Books'],
    correctAnswer: 'Ice Cream',
  },
  {
    question: 'What color are bananas?',
    options: ['Blue', 'Yellow', 'Red'],
    correctAnswer: 'Yellow',
  },
  {
    question: 'How many stars are in the sky?',
    options: ['Two', 'Infinite', 'One Hundred'],
    correctAnswer: 'Infinite',
  },
];

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(string | null)[]>(
    Array(questions.length).fill(null)
  );
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelectOption = (option: string) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = option;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    let totalScore = 0;
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        totalScore += 10;
      }
    });
    setScore(totalScore);
    setShowResults(true);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswers(Array(questions.length).fill(null));
    setShowResults(false);
    setScore(0);
  };

  const allQuestionsAnswered = selectedAnswers.every(answer => answer !== null);

  return (
    <>
      <GradientBackground />
      <QuizContainer >
        <Mascot isVisible={!showResults && currentQuestion === 0} />
        {!showResults ? (
          <>
            <div className="text-center mb-10">
              <h1 className="text-5xl  font-serif italic text-transparent bg-linear-to-r from-[#003851] to-[#30c1ff] bg-clip-text mb-2">
                Test Your Knowledge
              </h1>
              <p className="text-[#15313d] text-sm md:text-base">
                Answer all questions to see your results
                </p>
            </div>

            <ProgressIndicator
              totalQuestions={questions.length}
              currentQuestion={currentQuestion}
            />

            <QuestionCard 
              questionNumber={currentQuestion + 1}
              question={questions[currentQuestion].question}
              options={questions[currentQuestion].options}
              selectedOption={selectedAnswers[currentQuestion]}
              onSelectOption={handleSelectOption}
            />

            {currentQuestion === questions.length - 1 ? (
              <SubmitButton 
                onSubmit={handleSubmit} 
                disabled={!allQuestionsAnswered}
              />
            ) : (
              <NavigationButtons
                onBack={handleBack}
                onNext={handleNext}
                showBack={currentQuestion > 0}
                showNext={selectedAnswers[currentQuestion] !== null}
              />
            )}
          </>
        ) : (
          <ResultsScreen
            score={score}
            totalQuestions={questions.length}
            onRestart={handleRestart}
          />
        )}
      </QuizContainer>
    </>
  );
}
