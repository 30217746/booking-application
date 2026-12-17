import { getBuildings, getTypes } from "@/lib/data";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Buildings" };

// Dynamic: the answer depends on ?without=, which is different​
// on each visit, so this page can't be built in advance.​
export default async function BuildingsPage({
  searchParams,
}: PageProps<"/buildings">) {
  const query = await searchParams;

  const types = await getTypes();
  const without = types.find((t:any) => t === query.without);
  if (query.without !== undefined && !without) notFound();

  const buildings = await getBuildings(without);

    return (
        <>
          <h1 className="text-4xl font-bold tracking-tight">Buildings</h1>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {buildings.map((b:any) => (
                <li key={b.id} className="rounded-md border border-rule p-5">
                    <h2 className="text-2xl font-bold">{b.name}</h2>
                    <p>{b._count.resources} resources</p>
                </li>
            ))}
          </ul>
        </>
    );
}