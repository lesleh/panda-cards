"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  CheckCircle,
} from "lucide-react";
import Flashcard from "./Flashcard";

type Card = {
  id: string;
  front: string;
  back: string;
  tags: string[];
};

type StudyPageProps = {
  deck: {
    id: string;
    name: string;
    cards: Card[];
  };
};

export default function StudyMode({ deck }: StudyPageProps) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [studiedCards, setStudiedCards] = useState<Set<string>>(new Set());

  const currentCard = deck.cards[currentCardIndex];
  const totalCards = deck.cards.length;
  const studiedCount = studiedCards.size;

  const nextCard = () => {
    if (currentCardIndex < totalCards - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setIsFlipped(false);
    }
  };

  const prevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setIsFlipped(false);
    }
  };

  const markAsStudied = () => {
    setStudiedCards((prev) => new Set([...prev, currentCard.id]));
  };

  const resetStudy = () => {
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setStudiedCards(new Set());
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === "ArrowRight") {
        if (currentCardIndex < totalCards - 1) {
          setCurrentCardIndex(currentCardIndex + 1);
          setIsFlipped(false);
        }
      } else if (e.key === "ArrowLeft") {
        if (currentCardIndex > 0) {
          setCurrentCardIndex(currentCardIndex - 1);
          setIsFlipped(false);
        }
      }
    };

    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, [currentCardIndex, totalCards]);

  if (totalCards === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            No cards to study
          </h1>
          <p className="text-gray-600 mb-6">
            This deck doesn&apos;t have any cards yet.
          </p>
          <Link
            href={`/decks/${deck.id}`}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Deck
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <Link
            href={`/decks/${deck.id}`}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Deck
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">
            Studying: {deck.name}
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            <span className="font-medium">{studiedCount}</span> / {totalCards}{" "}
            studied
          </div>
          <button
            onClick={resetStudy}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">
            Card {currentCardIndex + 1} of {totalCards}
          </span>
          <span className="text-sm text-gray-600">
            {Math.round((studiedCount / totalCards) * 100)}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(studiedCount / totalCards) * 100}%` }}
          />
        </div>
      </div>

      {/* Flashcard */}
      <div className="max-w-2xl mx-auto">
        <Flashcard
          card={currentCard}
          isFlipped={isFlipped}
          onFlip={() => setIsFlipped(!isFlipped)}
        />

        {/* Controls */}
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={prevCard}
            disabled={currentCardIndex === 0}
            className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          <div className="flex gap-4">
            {isFlipped && !studiedCards.has(currentCard.id) && (
              <button
                onClick={markAsStudied}
                className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                <CheckCircle className="w-4 h-4" />
                Mark as Studied
              </button>
            )}

            {studiedCards.has(currentCard.id) && (
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-lg">
                <CheckCircle className="w-4 h-4" />
                Studied
              </div>
            )}
          </div>

          <button
            onClick={nextCard}
            disabled={currentCardIndex === totalCards - 1}
            className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            Keyboard shortcuts:{" "}
            <kbd className="bg-gray-100 px-2 py-1 rounded">Space</kbd> to flip •{" "}
            <kbd className="bg-gray-100 px-2 py-1 rounded">←</kbd>{" "}
            <kbd className="bg-gray-100 px-2 py-1 rounded">→</kbd> to navigate
          </p>
        </div>
      </div>
    </div>
  );
}
