"use client";

import { useParams } from "next/navigation";
import { NewsArticle } from "@/components/SchoolDataPages";

export default function Page() {
  const { slug } = useParams<{ slug: string }>();
  return <NewsArticle slug={slug} />;
}
