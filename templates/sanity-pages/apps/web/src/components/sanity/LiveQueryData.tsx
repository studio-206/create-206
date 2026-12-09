import { PropsWithChildren } from "react";

import { useQuery } from "@/sanity/loader";

import { Slot } from "@radix-ui/react-slot";
import type { QueryParams } from "@sanity/client";
import type { QueryResponseInitial } from "@sanity/react-loader";

type PreviewDataProps<T = unknown> = PropsWithChildren<{
  initial: QueryResponseInitial<T>;
  query: string;
  params: QueryParams;
}>;

// Swaps in live data while the page is open in the Studio's Presentation tool
export function LiveQueryData<T = unknown>(props: PreviewDataProps<T>) {
  const { initial, query, params = {}, ...rest } = props;
  const { data } = useQuery<T>(query, params, { initial });

  const previewProps = { ...rest, data };

  return <Slot {...previewProps} />;
}
