// ./src/pages/_app.tsx
import { AppProps } from "next/app";
import { lazy, Suspense } from "react";

import { SanityImage } from "@/components/CMSImage";
import { Layout } from "@/components/Layout";
import { SEOType } from "@/components/SEO";

import "@/styles/globals.css";

export interface SharedPageProps {
  draftMode: boolean;
  seo: SEOType;
  settings: { favicon: SanityImage; seo: SEOType }[];
}

const VisualEditing = lazy(() => import("@/components/sanity/VisualEditing"));

export default function App({ Component, pageProps }: AppProps<SharedPageProps>) {
  const { draftMode, settings, seo } = pageProps;

  const defaultSeo = settings?.[0]?.seo;
  const favicon = settings?.[0]?.favicon;

  return (
    <>
      {draftMode && (
        // Full page navigation is required to hit the API route.
        // eslint-disable-next-line @next/next/no-html-link-for-pages
        <a
          href="/api/disable-draft"
          className="fixed right-4 bottom-4 z-50 bg-red-500 p-2 shadow-lg"
        >
          Exit live preview
        </a>
      )}
      <Layout favicon={favicon} defaultSeo={defaultSeo} pageSeo={seo}>
        <Component {...pageProps} />
      </Layout>
      {draftMode && (
        <Suspense>
          <VisualEditing />
        </Suspense>
      )}
    </>
  );
}
