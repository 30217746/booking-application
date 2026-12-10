export const metadata: Metadata = { title: "Buildings" };

export default async function BuildingsPage() {
    const buildings = await getBuildings();

    return (
        <>
          <h1 className="text-4xl font-bold tracking-tight">Buildings</h1>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {buildings.map((b) => (
                <li key={b.id} className="rounded-md border border-rule p-5">
                    <h2 className="text-2xl font-bold">{b.name}</h2>
                    <p>{b._count.resources} resources</p>
                </li>
            ))}
          </ul>
        </>
    );
}