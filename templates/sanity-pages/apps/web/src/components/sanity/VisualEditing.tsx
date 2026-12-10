import { getClient, studioUrl } from "@/sanity/client";
import { useLiveMode } from "@/sanity/loader";

import { VisualEditing as SanityVisualEditing } from "@sanity/visual-editing/next-pages-router";

// Browser client for Live Mode; drafts are streamed from the Studio, so no token is needed here.
const client = getClient().withConfig({ stega: { enabled: true, studioUrl } });

export default function VisualEditing() {
  useLiveMode({ client, studioUrl });

  return <SanityVisualEditing />;
}
