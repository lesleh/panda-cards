import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import StudyMode from "@/components/StudyMode";

async function getDeck(id: string) {
  const deck = await prisma.deck.findUnique({
    where: { id },
    include: {
      cards: {
        orderBy: { createdAt: "asc" },
      },
    },
  });
  return deck;
}

export default async function StudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deck = await getDeck(id);

  if (!deck) {
    notFound();
  }

  return <StudyMode deck={deck} />;
}
