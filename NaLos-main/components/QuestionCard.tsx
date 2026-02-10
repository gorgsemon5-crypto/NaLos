'use client';

interface QuestionCardProps {
  question: string;
  options: string[];
  selectedAnswer: number | undefined;
  onAnswerChange: (optionIndex: number) => void;
  questionIndex: number;
}

export function QuestionCard({
  question,
  options,
  selectedAnswer,
  onAnswerChange,
  questionIndex,
}: QuestionCardProps) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h3 className="font-semibold text-gray-800 mb-3">{question}</h3>
      <div className="space-y-2">
        {options.map((option, oIndex) => (
          <div
            key={oIndex}
            className="flex items-center p-2 rounded hover:bg-gray-100 transition-colors"
          >
            <input
              type="radio"
              id={`q${questionIndex}-o${oIndex}`}
              name={`question-${questionIndex}`}
              value={oIndex}
              checked={selectedAnswer === oIndex}
              onChange={() => onAnswerChange(oIndex)}
              className="w-4 h-4 text-blue-600 cursor-pointer flex-shrink-0"
              style={{ pointerEvents: 'auto' }}
            />
            <label
              htmlFor={`q${questionIndex}-o${oIndex}`}
              className="mr-3 text-gray-700 cursor-pointer ml-2 flex-1"
            >
              {option}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}