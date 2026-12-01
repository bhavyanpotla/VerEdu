"use client";

import type { ReactNode } from "react";

export interface QuizQuestion {
  q: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

interface QuizCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedIndex: number | null;
  onAnswer: (index: number) => void;
  onNext: () => void;
}

export default function QuizCard({
  question,
  questionNumber,
  totalQuestions,
  selectedIndex,
  onAnswer,
  onNext,
}: QuizCardProps) {
  const answered = selectedIndex !== null;

  const progress = (questionNumber / totalQuestions) * 100;

  const getOptionStyle = (index: number): string => {
    if (!answered) {
      return "border-white/10 bg-white/5 hover:border-blue-400/50 hover:bg-blue-400/5 cursor-pointer";
    }

    if (index === question.answerIndex) {
      return "border-green-500/50 bg-green-500/10 text-green-300";
    }

    if (index === selectedIndex) {
      return "border-red-500/50 bg-red-500/10 text-red-300";
    }

    return "border-white/5 bg-white/[0.02] text-gray-500";
  };

  const optionLabels = ["A", "B", "C", "D"];

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-[#151923] p-6 sm:p-8">

      <div className="mb-7 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-400">
          Question {questionNumber} of {totalQuestions}
        </span>

        <span className="text-sm font-semibold text-blue-400">
          {Math.round(progress)}% completed
        </span>
      </div>

      <div className="mb-8 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-blue-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2 className="mb-8 text-xl font-semibold leading-relaxed text-white sm:text-2xl">
        {question.q}
      </h2>

      <div className="space-y-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            type="button"
            disabled={answered}
            onClick={() => onAnswer(index)}
            className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all duration-200 ${getOptionStyle(index)}`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-bold">
              {optionLabels[index]}
            </span>

            <span className="flex-1 text-sm font-medium sm:text-base">
              {option}
            </span>

            {answered && index === question.answerIndex && (
              <span className="text-lg text-green-400">✓</span>
            )}

            {answered &&
              index === selectedIndex &&
              index !== question.answerIndex && (
                <span className="text-lg text-red-400">✕</span>
              )}
          </button>
        ))}
      </div>

      {answered && (
        <div
          className={`mt-6 rounded-xl border p-5 ${
            selectedIndex === question.answerIndex
              ? "border-green-500/30 bg-green-500/10"
              : "border-red-500/30 bg-red-500/10"
          }`}
        >
          <h3
            className={`mb-2 font-semibold ${
              selectedIndex === question.answerIndex
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {selectedIndex === question.answerIndex
              ? "Correct Answer!"
              : "Incorrect Answer"}
          </h3>

          <p className="text-sm leading-relaxed text-gray-300">
            {question.explanation}
          </p>
        </div>
      )}

      {answered && (
        <button
          type="button"
          onClick={onNext}
          className="mt-7 w-full rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-500"
        >
          {questionNumber === totalQuestions
            ? "View Results"
            : "Next Question →"}
        </button>
      )}
    </div>
  );
}