import { createClient, type SanityClient } from "next-sanity";

export const studioUrl = process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || "http://localhost:3333";

export function getClient(previewToken?: string): SanityClient {
  return createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2022-03-07",
    useCdn: !previewToken,
    perspective: previewToken ? "drafts" : "published",
    stega: {
      enabled: !!previewToken,
      studioUrl,
    },
    token: previewToken,
  });
}
