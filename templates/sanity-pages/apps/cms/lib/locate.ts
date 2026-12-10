import { defineLocations, type DocumentLocationResolvers } from "sanity/presentation";

// Tells the Presentation tool which front-end routes render each document type
export const locations: DocumentLocationResolvers = {
  post: defineLocations({
    select: { title: "title", slug: "slug.current" },
    resolve: (doc) => ({
      locations: doc?.slug
        ? [
            { title: doc.title || "Untitled", href: `/${doc.slug}` },
            { title: "Posts", href: "/" },
          ]
        : [],
    }),
  }),
};
