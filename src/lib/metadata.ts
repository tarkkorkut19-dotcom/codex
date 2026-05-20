import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-content";

export function buildMetadata(
  title: string,
  description: string,
): Metadata {
  return {
    title: `${title} | ${siteConfig.companyName}`,
    description,
  };
}
