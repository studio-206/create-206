import { deskStructure } from "./deskStructure";
import { locations } from "./lib/locate";
import { schemaTypes } from "./schemas";

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { isDev } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";

const devOnlyPlugins = [visionTool()];

const previewUrl = process.env.SANITY_STUDIO_PREVIEW_URL;

export default defineConfig({
  name: "default",
  title: "Sanity Pages Template",

  projectId: process.env.SANITY_STUDIO_SANITY_PROJECT_ID || "",
  dataset: process.env.SANITY_STUDIO_SANITY_DATASET || "",
  apiVersion: process.env.SANITY_STUDIO_SANITY_API_VERSION || "2022-03-07",

  plugins: [
    structureTool({ structure: deskStructure }),
    ...(isDev ? devOnlyPlugins : []),
    presentationTool({
      resolve: { locations },
      previewUrl: {
        draftMode: {
          enable: `${previewUrl}/api/draft`,
        },
      },
    }),
  ],

  schema: {
    types: schemaTypes,
  },
});
