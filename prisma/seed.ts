import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed...");

  // Create a sample user
  const user = await prisma.user.upsert({
    where: { email: "demo@example.com" },
    update: {},
    create: {
      email: "demo@example.com",
      name: "Demo User",
    },
  });

  // Create a sample deck
  const deck = await prisma.deck.upsert({
    where: { id: "demo-deck" },
    update: {},
    create: {
      id: "demo-deck",
      name: "Spanish Vocabulary",
      description: "Basic Spanish words and phrases",
      userId: user.id,
      isPublic: true,
    },
  });

  // Create sample cards
  const cards = [
    { front: "Hello", back: "Hola", tags: ["greetings"] },
    { front: "Goodbye", back: "Adiós", tags: ["greetings"] },
    { front: "Thank you", back: "Gracias", tags: ["politeness"] },
    { front: "Please", back: "Por favor", tags: ["politeness"] },
    { front: "Water", back: "Agua", tags: ["nouns", "food"] },
  ];

  for (const cardData of cards) {
    await prisma.card.upsert({
      where: {
        id: `${deck.id}-${cardData.front.toLowerCase().replace(" ", "-")}`,
      },
      update: {},
      create: {
        id: `${deck.id}-${cardData.front.toLowerCase().replace(" ", "-")}`,
        front: cardData.front,
        back: cardData.back,
        tags: cardData.tags,
        deckId: deck.id,
        userId: user.id,
      },
    });
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
