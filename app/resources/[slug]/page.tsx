export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {​
  const { slug } = await params;​
  const resource = await getResource(slug);​
  return { title: resource?.name };​
}

export default async function ResourcePage({ params }: PageProps<"/resources/[slug]">) {​
  const { slug } = await params;​
  const resource = await getResource(slug);​
  if (!resource) notFound();​

  return (​
    <article​
      data-type={resource.type}​
      className="space-y-4 rounded-md bg-(--block) p-6 text-(--on-block) sm:p-8"​
    >​
      <h1 className="text-4xl font-bold tracking-tight">{resource.name}</h1>​
      <p className="text-xl font-semibold">Up to {resource.capacity} people</p>​
      <p>In the {resource.building.name}</p>​
    </article>​
  );​
}