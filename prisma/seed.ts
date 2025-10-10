import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      {
        title: "Tennis Racket Pro",
        price: 15999,
        image: "/seed/racket.jpg",
        description: "Лека и бърза.",
      },
      {
        title: "Snooker Cue",
        price: 8999,
        image: "/seed/cue.jpg",
        description: "Точно насочване.",
      },
      {
        title: "Running Shoes",
        price: 12999,
        image: "/seed/shoes.jpg",
        description: "Маратонки за бягане.",
      },
    ],
    skipDuplicates: true,
  });
}

main().finally(() => prisma.$disconnect());
