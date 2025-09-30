"use client";

import { Edit, Trash2 } from "lucide-react";
import Link from "next/link";

type CardActionsProps = {
  deckId: string;
  cardId: string;
  onDelete?: () => void;
};

export default function CardActions({
  deckId,
  cardId,
  onDelete,
}: CardActionsProps) {
  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this card?")) {
      if (onDelete) {
        onDelete();
      } else {
        // TODO: Implement delete functionality
        console.log("Delete card:", cardId);
      }
    }
  };

  return (
    <div className="flex justify-end gap-2 pt-4 border-t border-gray-100">
      <Link
        href={`/decks/${deckId}/cards/${cardId}/edit`}
        className="inline-flex items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors"
      >
        <Edit className="w-4 h-4" />
        Edit
      </Link>
      <button
        className="inline-flex items-center gap-1 text-gray-600 hover:text-red-600 transition-colors"
        onClick={handleDelete}
      >
        <Trash2 className="w-4 h-4" />
        Delete
      </button>
    </div>
  );
}
