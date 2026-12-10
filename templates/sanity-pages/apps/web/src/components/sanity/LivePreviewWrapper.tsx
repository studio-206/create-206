import { PropsWithChildren } from "react";

import { LiveQueryData } from "./LiveQueryData";

import { Slot } from "@radix-ui/react-slot";
import type { QueryParams } from "@sanity/client";
import type { QueryResponseInitial } from "@sanity/react-loader";

type PreviewWrapperProps<T> = PropsWithChildren<{
  /**
   * The result of `loadQuery`, fetched in getStaticProps
   *  */
  initial: QueryResponseInitial<T>;
  isEnabled?: boolean;
  query?: string;
  params?: QueryParams;
}>;

/**
 *  # IMPORTANT
 *  The child component needs to have a data prop which is what the query puts its results into
 *
 *  Component just renders its children if preview mode is not enabled
 *  Otherwise, it renders the children with live data
 **/
export function LiveQueryWrapper<T>(props: PreviewWrapperProps<T>) {
  const {
    // Is live query mode active?
    isEnabled = false,
    // If so, listen to this query
    query = null,
    // With these params
    params = {},
    // The data fetched on the server
    initial,
    // Separate remaining props to pass to the child
    ...rest
  } = props;

  // Render child with the server data
  if (!isEnabled || !query) {
    const nonPreviewProps = { ...rest, data: initial.data };

    return <Slot {...nonPreviewProps} />;
  }

  // Swap initial data for live data
  return (
    <LiveQueryData initial={initial} query={query} params={params}>
      {props.children}
    </LiveQueryData>
  );
}
