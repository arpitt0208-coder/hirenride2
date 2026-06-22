import type { Metadata } from "next";
import {
  BlogHeroSection,
  BlogRelatedArticlesSection,
  BlogTrendingSection,
} from "@/components/Blog";
import { SiteLayout } from "@/components/Layout";

export const metadata: Metadata = {
  title: "Blogs | Hire N Ride",
  description:
    "Discover stories from the Himalayas — expert travel guides, safety tips, and adventure stories for your next mountain bike trip.",
};

export default function BlogsPage() {
  return (
    <SiteLayout>
      <BlogHeroSection ctaHref="#trending" />
      <BlogTrendingSection />
      <BlogRelatedArticlesSection />
    </SiteLayout>
  );
}
