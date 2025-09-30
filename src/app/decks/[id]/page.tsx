import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Plus, Play } from "lucide-react";
import CardActions from "@/components/CardActions";

type DeckWithCards = {
  id: string;
  name: string;
  description: string | null;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  user: {
    name: string | null;
    email: string;
  };
  cards: {
    id: string;
    front: string;
    back: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
  }[];
};

async function getDeck(id: string): Promise<DeckWithCards | null> {
  const deck = await prisma.deck.findUnique({
    where: { id },
    include: {
      cards: {
        orderBy: { createdAt: "asc" },
      },
      user: {
        select: { name: true, email: true },
      },
    },
  });
  return deck;
}

export default async function DeckPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deck = await getDeck(id);

  if (!deck) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Decks
          </Link>
        </div>

        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {deck.name}
            </h1>
            {deck.description && (
              <p className="text-gray-600 mb-4">{deck.description}</p>
            )}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>
                {deck.cards.length} card{deck.cards.length !== 1 ? "s" : ""}
              </span>
              <span>by {deck.user.name || deck.user.email}</span>
              <span>{deck.isPublic ? "Public" : "Private"}</span>
            </div>
          </div>

          <div className="flex gap-2">
            {deck.cards.length > 0 && (
              <Link
                href={`/decks/${deck.id}/study`}
                className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                <Play className="w-4 h-4" />
                Study Deck
              </Link>
            )}
            <Link
              href={`/decks/${deck.id}/cards/new`}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Card
            </Link>
          </div>
        </div>
      </div>

      {/* Cards */}
      {deck.cards.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Plus className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            No cards yet
          </h2>
          <p className="text-gray-500 mb-6">Add your first card to this deck</p>
          <Link
            href={`/decks/${deck.id}/cards/new`}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add First Card
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {deck.cards.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden"
            >
              <div className="p-4">
                {/* Front */}
                <div className="mb-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">
                    Front
                  </h3>
                  <p className="text-gray-900">{card.front}</p>
                </div>

                {/* Back */}
                <div className="mb-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">
                    Back
                  </h3>
                  <p className="text-gray-900">{card.back}</p>
                </div>

                {/* Tags */}
                {card.tags.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-sm font-medium text-gray-500 mb-1">
                      Tags
                    </h3>
                    <div className="flex flex-wrap gap-1">
                      {card.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <CardActions deckId={deck.id} cardId={card.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
