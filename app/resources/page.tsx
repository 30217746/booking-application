import { getResources, getTypes } from "@/lib/data";
import ResourceCard from "../_components/resource-card";
import { resources } from "@/lib/resources";
import { notFound } from "next/navigation";
import Link from "next/link";

// Every link carries both filters, so choosing one keeps the other.​
function hrefFor(type?: string, min?: number) {
  const params = new URLSearchParams();
  if (type) params.set("type", type);
  if (min) params.set("min", String(min));
  return `/resources?${params}`;
}

export default async function ResourcesPage({
  searchParams,
}: PageProps<"/resources">) {
  const query = await searchParams;

  const types = await getTypes();
  const type = types.find((t: any) => t === query.type);

  if (query.type !== undefined && !type) notFound();

  const min =
    query.min === undefined ? undefined : Number(query.min);

  if (
    min !== undefined &&
    (!Number.isInteger(min) || min < 1)
  ) {
    notFound();
  }

  const resources = await getResources(type, min);

  const filterLink =
    "capitalize underline aria-[current=page]:font-bold";

  const sizes = [5, 10, 25]; //above the page function

  return (
    <>
      <h1 className="mb-6 text-4xl font-bold tracking-tight">Resources</h1>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8 sm:rounded-md sm:border sm:border-rule sm:p-8 sm:period-grid lg:grid-cols-3">
        <nav aria-label="Filter by size">
          <Link href={hrefFor(type)} className={filterLink}
            aria-current={min ? undefined : "page"}>Any size</Link>
          {sizes.map((n) => (
            <Link
              key={n}
              href={hrefFor(type, n)}
              aria-current={n === min ? "page" : undefined}
              className={filterLink}
            >
              {n}+ seats
            </Link>
          ))}
        </nav>
        {resources.map((r: any) => (
          <ResourceCard key={r.id} resource={r} popular={r.capacity > 20} />
        ))}
      </section>
    </>
  );
}