import "server-only";
import { prisma } from "@/lib/prisma";

// Every building, A to Z, with how many resources it has.
// select, not include: only the fields the page shows leave the database.
export async function getBuildings() {
    return prisma.building.findMany({
        orderBy: { name: "asc" },
        select: {
            id: true,
            startsAt: true,
            endsAt: true,
            resource: {
                select: { slug: true, name: true, building: { select: { name: true } } },
            },
        },
    });
}

// One resource by its slug, or null if there isn't one.​
export async function getResource(slug: string) {​
  return prisma.resource.findUnique({​
    where: { slug },​
    select: {​
      name: true,​
      type: true,​
      capacity: true,​
      building: { select: { name: true } },​
    },​
  });​
}