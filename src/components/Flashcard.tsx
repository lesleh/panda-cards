"use client";

type Card = {
  id: string;
  front: string;
  back: string;
  tags: string[];
};

type FlashcardProps = {
  card: Card;
  isFlipped: boolean;
  onFlip: () => void;
  className?: string;
};

export default function Flashcard({ card, isFlipped, onFlip, className = "" }: FlashcardProps) {
  return (
    <div
      className={`relative bg-white rounded-xl shadow-lg border-2 cursor-pointer transition-all duration-300 min-h-96 ${
        isFlipped ? "border-green-200" : "border-blue-200"
      } ${className}`}
      onClick={onFlip}
    >
      <div className="p-8 flex flex-col justify-center items-center text-center min-h-96">
        {!isFlipped ? (
          <>
            <div className="text-sm font-medium text-blue-600 mb-4">
              FRONT
            </div>
            <div className="text-2xl text-gray-900 mb-6">
              {card.front}
            </div>
            <div className="text-sm text-gray-500">
              Click to reveal answer
            </div>
          </>
        ) : (
          <>
            <div className="text-sm font-medium text-green-600 mb-4">
              BACK
            </div>
            <div className="text-2xl text-gray-900 mb-6">
              {card.back}
            </div>
            {card.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 justify-center">
                {card.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}