import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const cards = await prisma.card.findMany({
      where: { deckId: id },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json(cards);
  } catch (error) {
    console.error("Error fetching cards:", error);
    return NextResponse.json(
      { error: "Failed to fetch cards" },
      { status: 500 },
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { front, back, tags, userId } = body;

    if (!front || !back || !userId) {
      return NextResponse.json(
        { error: "Front, back, and userId are required" },
        { status: 400 },
      );
    }

    const card = await prisma.card.create({
      data: {
        front,
        back,
        tags: tags || [],
        deckId: id,
        userId,
      },
    });

    return NextResponse.json(card, { status: 201 });
  } catch (error) {
    console.error("Error creating card:", error);
    return NextResponse.json(
      { error: "Failed to create card" },
      { status: 500 },
    );
  }
}
