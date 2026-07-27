"use client";

import React from "react";
import { useAuthStore } from "@/store/Auth";
import HomeDashboard from "./HomeDashboard";
import LandingPage from "./LandingPage";
import { QuestionDocument } from "@/models";

interface HomeContainerProps {
  initialQuestions: QuestionDocument[];
}

/**
 * HomeContainer is a Client Component wrapper that handles dynamic view switching
 * on the root route `/` depending on whether a user is authenticated.
 */
export default function HomeContainer({ initialQuestions }: HomeContainerProps) {
  const { user, hydrated } = useAuthStore();

  // Prevent UI flashing/layout shifts during rehydration by rendering a clean dark loading state
  if (!hydrated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
      </div>
    );
  }

  // Render the dashboard if logged in, otherwise show the landing page
  if (user) {
    return (
      <div className="min-h-screen bg-black text-white pt-28 pb-16">
        <div className="container mx-auto px-4">
          <HomeDashboard initialQuestions={initialQuestions} />
        </div>
      </div>
    );
  }

  return <LandingPage />;
}
