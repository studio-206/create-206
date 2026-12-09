import { useRouter } from "next/router";
import React, { PropsWithChildren, useEffect } from "react";

import { revalidatePath } from "@/utils/revalidate-path";

import { SanityImage } from "./CMSImage";
import SEO, { SEOType } from "./SEO";

type LayoutProps = PropsWithChildren<{
  favicon: SanityImage;
  defaultSeo: SEOType;
  pageSeo: SEOType;
}>;

export const Layout: React.FC<LayoutProps> = ({ children, favicon, defaultSeo, pageSeo }) => {
  const router = useRouter();

  useEffect(() => {
    revalidatePath(router.asPath);
  }, []);

  return (
    <>
      <SEO favicon={favicon} defaultSeo={defaultSeo} pageSeo={pageSeo} />
      <main>{children}</main>
    </>
  );
};
