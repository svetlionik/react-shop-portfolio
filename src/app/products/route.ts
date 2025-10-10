import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// избягваме кеширане в App Router за този рут
export const revalidate = 0;
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(products);
  } catch (err) {
    console.error("[GET /api/products] error:", err);
    return NextResponse.json(
      { message: "Failed to load products" },
      { status: 500 }
    );
  }
}
