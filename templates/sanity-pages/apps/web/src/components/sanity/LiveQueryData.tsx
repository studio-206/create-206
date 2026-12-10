import { useLiveQuery } from "next-sanity/preview";
import { PropsWithChildren } from "react";

import { Slot } from "@radix-ui/react-slot";
import { QueryParams } from "@sanity/client";

type PreviewDataProps<T = unknown> = PropsWithChildren<{
  initialData: T;
  query: string;
  params: QueryParams;
}>;

// Browser-only preview component
export function LiveQueryData<T = unknown>(props: PreviewDataProps<T>) {
  const { initialData, query, params = {}, ...rest } = props;
  const [data] = useLiveQuery(initialData, query, params);

  const previewProps = { ...rest, data };

  return <Slot {...previewProps} />;
}
