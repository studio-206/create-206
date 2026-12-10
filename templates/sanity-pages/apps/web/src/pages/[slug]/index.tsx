import { GetStaticPaths, InferGetStaticPropsType } from "next";
import { SanityDocument } from "next-sanity";

import { getClient } from "@/sanity/client";
import { loadQuery } from "@/sanity/loader";
import { POST_QUERY, POSTS_SLUG_QUERY, SETTINGS_QUERY } from "@/sanity/queries";
import { token } from "@/sanity/token";

import Post from "@/components/pageComponents/Post";
import { LiveQueryWrapper } from "@/components/sanity/LivePreviewWrapper";

export default function SinglePost(props: InferGetStaticPropsType<typeof getStaticProps>) {
  const isEnabled = props.draftMode;

  return (
    <LiveQueryWrapper
      isEnabled={isEnabled}
      query={POST_QUERY}
      params={props.params}
      initial={props.initial}
    >
      <Post data={props.initial.data} />
    </LiveQueryWrapper>
  );
}

export const getStaticProps = async ({
  params = {},
  draftMode = false,
}: {
  params?: Record<string, string>;
  draftMode?: boolean;
}) => {
  const previewToken = draftMode ? token : undefined;
  const initial = await loadQuery<SanityDocument>(POST_QUERY, params, previewToken);
  const settings = await getClient(previewToken).fetch<SanityDocument[]>(SETTINGS_QUERY);

  return {
    props: {
      initial,
      settings,
      params,
      draftMode,
    },
  };
};

// Prepare Next.js to know which routes already exist
export const getStaticPaths: GetStaticPaths = async () => {
  const paths = await getClient().fetch(POSTS_SLUG_QUERY);

  return { paths, fallback: "blocking" };
};
