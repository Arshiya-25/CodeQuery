import React from "react";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { databases } from "@/models/server/config";
import {
  db,
  questionAttachmentBucket,
  questionCollection,
} from "@/models/name";
import { Query } from "node-appwrite";
import slugify from "@/utils/slugify";
import { storage } from "@/models/client/config";
import HeroSectionHeader from "./HeroSectionHeader";

export default async function HeroSection() {
  const questions = await databases.listDocuments(db, questionCollection, [
    Query.orderDesc("$createdAt"),
    Query.limit(8),
  ]);

  const dbProducts = questions.documents.map((q) => ({
    title: q.title,
    link: `/questions/${q.$id}/${slugify(q.title)}`,
    thumbnail: q.attachmentId
      ? storage.getFilePreview(questionAttachmentBucket, q.attachmentId)
      : "https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&w=600&q=80",
  }));

  // Pad to at least 8 items for the parallax layout
  const products = [...dbProducts];
  if (products.length < 8) {
    const mockThumbnails = [
      "https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=600&q=80",
    ];
    const startingLength = products.length;
    for (let i = startingLength; i < 8; i++) {
      products.push({
        title: `CodeQuery Project ${i - startingLength + 1}`,
        link: "#",
        thumbnail: mockThumbnails[i % mockThumbnails.length],
      });
    }
  }

  return <HeroParallax header={<HeroSectionHeader />} products={products} />;
}
