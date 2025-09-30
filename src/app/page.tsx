import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, BookOpen, Users } from "lucide-react";

type DeckWithCounts = {
  id: string;
  name: string;
  description: string | null;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  _count: {
    cards: number;
  };
  user: {
    name: string | null;
    email: string;
  };
};

async function getDecks(): Promise<DeckWithCounts[]> {
  const decks = await prisma.deck.findMany({
    include: {
      _count: {
        select: { cards: true },
      },
      user: {
        select: { name: true, email: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
  return decks;
}

export default async function Home() {
  const decks = await getDecks();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">🐼 Panda Cards</h1>
          <p className="text-gray-600 mt-2">
            Master new skills with interactive flashcards
          </p>
        </div>
        <Link
          href="/decks/new"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Deck
        </Link>
      </div>

      {decks.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            No decks yet
          </h2>
          <p className="text-gray-500 mb-6">
            Create your first flashcard deck to get started
          </p>
          <Link
            href="/decks/new"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Your First Deck
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {decks.map((deck: DeckWithCounts) => (
            <div
              key={deck.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {deck.name}
                  </h3>
                  {deck.isPublic && (
                    <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-sm px-2 py-1 rounded">
                      <Users className="w-3 h-3" />
                      Public
                    </span>
                  )}
                </div>
                {deck.description && (
                  <p className="text-gray-600 mb-4">{deck.description}</p>
                )}
                <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
                  <span>
                    {deck._count.cards} card{deck._count.cards !== 1 ? "s" : ""}
                  </span>
                  <span>by {deck.user.name || deck.user.email}</span>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/decks/${deck.id}`}
                    className="flex-1 text-center border border-gray-300 text-gray-700 px-3 py-2 rounded hover:bg-gray-50 transition-colors"
                  >
                    View Deck
                  </Link>
                  {deck._count.cards > 0 && (
                    <Link
                      href={`/decks/${deck.id}/study`}
                      className="flex-1 text-center bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 transition-colors"
                    >
                      Study
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
