import "server-only";
import { prisma } from "@/lib/prisma";

export async function getBuildings(without?: ResourceType) {​
  return prisma.building.findMany({​
    where: {​
      resources: without​
        ? { none: { type: without } }​
        : undefined,​
    },​
    orderBy: { name: "asc" },​
    select: {​
      id: true,​
      name: true,​
      _count: { select: { resources: true } },​
    },​
  });​
}

export async function getResources(​
  type?: ResourceType,​
  min?: number,​
) {​
  return prisma.resource.findMany({​
    where: { type, capacity: { gte: min } },​
    orderBy: { name: "asc" },​
    select: {​
      id: true, slug: true, name: true,​
      type: true, capacity: true,​
    },​
  });​
}

// The id arrives as text. "abc" becomes NaN, and NaN makes Prisma​
// throw an error, so if it isn't a whole number, it's not found.​
export async function getBooking(idFromUrl: string) {​
  const id = Number(idFromUrl);​
  if (!Number.isInteger(id)) return null;​

  return prisma.booking.findUnique({​
    where: { id },​
    select: {​
      startsAt: true,​
      endsAt: true,​
      resource: {​
        select: { name: true, building: { select: { name: true } } },​
      },​
    },
  });
}

export async function getTypes() {​
  const rows = await prisma.resource.findMany({​
    distinct: ["type"],​
    orderBy: { type: "asc" },​
    select: { type: true },​
  });​
  return rows.map((row) => row.type);​
}