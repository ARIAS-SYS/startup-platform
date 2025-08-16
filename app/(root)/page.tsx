import { auth } from "@/auth";
import { SatartupCard, StartupTypeCard } from "@/components/SatartupCard";
import { SearchForm } from "@/components/SearchForm";
import { sanityFetch, SanityLive } from "@/sanity/lib/live";
import { STARTUPS_QUERY } from "@/sanity/lib/queries";

interface Props {
  searchParams: Promise<{ query?: string }>;
}

export default async function Home({ searchParams }: Props) {
  const query = (await searchParams).query;
  const params = { search: query || null };

  const session = await auth()
  console.log("🚀 ~ Home ~ session:", session)

  const { data: posts } = await sanityFetch({ query: STARTUPS_QUERY, params });

  return (
    <>
      <section className="pink_container pattern">
        <h1 className="heading">
          Presenta tu startup, <br />
          Conecta con emprendedores
        </h1>
        <p className="sub-heading !max-w-3xl">
          Envía ideas, vota propuestas y destaca en concursos virtuales
        </p>

        <SearchForm query={query} />
      </section>

      <section className="section_container">
        <p className="text-30-semibold">
          {query ? `Search results for "${query}"` : "All Startups"}
        </p>
        <ul className="mt-7 card_grid">
          {posts.map((post: StartupTypeCard) => (
            <SatartupCard key={post._id} post={post} />
          ))}
        </ul>
      </section>
      <SanityLive />
    </>
  );
}
