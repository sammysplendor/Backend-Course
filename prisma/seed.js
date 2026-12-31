import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.ts";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const creatorId = "e9d6c2ce-56e5-40ad-a878-46c409205fb6";

const movies = [
  {
    title: "The Last Lighthouse",
    overview:
      "A reclusive keeper discovers a signal from a ship that vanished decades ago.",
    releaseYear: 2024,
    genres: ["Mystery", "Drama"],
    runtime: 106,
    posterUrl: "https://placehold.co/600x900?text=The+Last+Lighthouse",
    createdBy: creatorId,
  },
  {
    title: "Neon Harbor",
    overview:
      "A rookie courier navigates a rain-soaked city where memories are traded.",
    releaseYear: 2023,
    genres: ["Science Fiction", "Thriller"],
    runtime: 108,
    posterUrl: "https://placehold.co/600x900?text=Neon+Harbor",
    createdBy: creatorId,
  },
  {
    title: "Maple Street in June",
    overview:
      "Neighbors come together to save the community garden that brought them together.",
    releaseYear: 2022,
    genres: ["Comedy", "Drama"],
    runtime: 96,
    posterUrl: "https://placehold.co/600x900?text=Maple+Street+in+June",
    createdBy: creatorId,
  },
  {
    title: "Orbit of Us",
    overview:
      "Two astronauts on a long mission find an unexpected connection across the stars.",
    releaseYear: 2025,
    genres: ["Romance", "Science Fiction"],
    runtime: 117,
    posterUrl: "https://placehold.co/600x900?text=Orbit+of+Us",
    createdBy: creatorId,
  },
  {
    title: "The Clockmaker's Secret",
    overview:
      "A young apprentice uncovers a hidden message inside the town's oldest clock.",
    releaseYear: 2021,
    genres: ["Adventure", "Family"],
    runtime: 102,
    posterUrl: "https://placehold.co/600x900?text=The+Clockmakers+Secret",
    createdBy: creatorId,
  },
  {
    title: "Wildwood Station",
    overview:
      "Stranded travelers form an unlikely team when a forest railway stops running.",
    releaseYear: 2020,
    genres: ["Adventure", "Drama"],
    runtime: 111,
    posterUrl: "https://placehold.co/600x900?text=Wildwood+Station",
    createdBy: creatorId,
  },
  {
    title: "A Recipe for Tomorrow",
    overview:
      "A determined chef reinvents her family's diner with help from an old friend.",
    releaseYear: 2024,
    genres: ["Comedy", "Romance"],
    runtime: 99,
    posterUrl: "https://placehold.co/600x900?text=A+Recipe+for+Tomorrow",
    createdBy: creatorId,
  },
  {
    title: "Echoes Beneath",
    overview:
      "A team of cave researchers hears a voice that seems to know their futures.",
    releaseYear: 2023,
    genres: ["Horror", "Mystery"],
    runtime: 104,
    posterUrl: "https://placehold.co/600x900?text=Echoes+Beneath",
    createdBy: creatorId,
  },
  {
    title: "Paper Planets",
    overview:
      "A curious child and a retired pilot build a model of the solar system together.",
    releaseYear: 2019,
    genres: ["Family", "Drama"],
    runtime: 93,
    posterUrl: "https://placehold.co/600x900?text=Paper+Planets",
    createdBy: creatorId,
  },
  {
    title: "The Quiet Frequency",
    overview:
      "A late-night radio host receives a series of broadcasts from an unknown source.",
    releaseYear: 2025,
    genres: ["Thriller", "Mystery"],
    runtime: 115,
    posterUrl: "https://placehold.co/600x900?text=The+Quiet+Frequency",
    createdBy: creatorId,
  },
];

const main = async () => {
  try {
    console.log("Seeding movies...");
    for (const movie of movies) {
      await prisma.movie.create({
        data: movie,
      });

      console.log(`Movie created: ${movie.title}`);
    }
    console.log("Seeding completed!");
  } catch (error) {
    console.error("SEEDING FAILED:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

main();
