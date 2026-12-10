import type { QueryParams } from "next-sanity";

import { getClient } from "@/sanity/client";

import type { QueryResponseInitial } from "@sanity/react-loader";

export { useLiveMode, useQuery } from "@sanity/react-loader";

// Server-side fetch that keeps the Content Source Map, so `useQuery` can take over in Presentation.
export async function loadQuery<T>(
  query: string,
  params: QueryParams = {},
  previewToken?: string,
): Promise<QueryResponseInitial<T>> {
  const client = getClient(previewToken);
  const perspective = previewToken ? "drafts" : "published";
  const { result, resultSourceMap } = await client.fetch<T>(query, params, {
    filterResponse: false,
    resultSourceMap: previewToken ? "withKeyArraySelector" : false,
  });

  // getStaticProps can't serialise `undefined`, so the key is left out when there's no source map.
  return {
    data: result,
    perspective,
    ...(resultSourceMap && { sourceMap: resultSourceMap }),
  } as QueryResponseInitial<T>;
}
