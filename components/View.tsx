import { client } from "@/sanity/lib/client";
import { Ping } from "./Ping";
import { STARTUP_VIEWS_QUERY } from "@/sanity/lib/queries";
import { writeClient } from "@/sanity/lib/write-client";
import { after } from "next/server";

interface Props {
  id: string;
}

export const View = async ({ id }: Props) => {
  console.log("🚀 ~ View ~ id:", id)
  const { views: totalView } = await client
  .withConfig({ useCdn: false })
  .fetch(STARTUP_VIEWS_QUERY, { id });
  
  after(
    async () =>
      await writeClient
    .patch(id)
    .set({ views: totalView + 1 })
    .commit()
  );
  console.log("🚀 ~ View ~ totalView:", totalView)

  return (
    <div className="view-container">
      <div className="absolute -top-2 -right-2">
        <Ping />
      </div>
      <p className="view-text">
        <span className="font-black">Views: {totalView}</span>
      </p>
    </div>
  );
};
