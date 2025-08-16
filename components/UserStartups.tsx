import { client } from "@/sanity/lib/client";
import { STARTUPS_BY_AUTHOR_QUERY } from "@/sanity/lib/queries";
import { SatartupCard, StartupTypeCard } from "./SatartupCard";

interface Props {
  id: string;
}

export const UserStartups = async ({ id }: Props) => {
  const startups = await client.fetch(STARTUPS_BY_AUTHOR_QUERY, { id });
  return (
    <>
      {startups.length > 0 ? (
        startups.map((startup: StartupTypeCard) => (
          <SatartupCard key={startup._id} post={startup} />
        ))
      ) : (
        <p>Aun no hay publicaciones</p>
      )}
    </>
  );
};
