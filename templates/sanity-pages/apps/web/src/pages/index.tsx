// ./src/pages/index.tsx
import { InferGetStaticPropsType } from "next";
import { SanityDocument } from "next-sanity";

import { getClient } from "@/sanity/client";
import { loadQuery } from "@/sanity/loader";
import { POSTS_QUERY, SETTINGS_QUERY } from "@/sanity/queries";
import { token } from "@/sanity/token";

import Posts from "@/components/pageComponents/Posts";
import { LiveQueryWrapper } from "@/components/sanity/LivePreviewWrapper";

export default function Home(props: InferGetStaticPropsType<typeof getStaticProps>) {
  const isEnabled = props.draftMode;

  return (
    <LiveQueryWrapper isEnabled={isEnabled} query={POSTS_QUERY} initial={props.initial}>
      <Posts data={props.initial.data} />
    </LiveQueryWrapper>
  );
}

export const getStaticProps = async ({ draftMode = false }) => {
  const previewToken = draftMode ? token : undefined;
  const initial = await loadQuery<SanityDocument[]>(POSTS_QUERY, {}, previewToken);
  const settings = await getClient(previewToken).fetch<SanityDocument[]>(SETTINGS_QUERY);

  return {
    props: {
      initial,
      settings,
      draftMode,
    },
  };
};
