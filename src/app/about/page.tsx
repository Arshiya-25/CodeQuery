import React from "react";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 pb-20 pt-36">
      <h1 className="mb-6 text-4xl font-bold bg-linear-to-b from-[#ffd319] via-[#ff2975] to-[#8c1eff] bg-clip-text text-transparent">
        About CodeQuery
      </h1>
      <p className="text-lg text-neutral-300 leading-relaxed mb-4">
        CodeQuery is a community-driven platform built for developers, programmers, and technology enthusiasts to share knowledge, ask questions, and collaborate on solving technical challenges.
      </p>
      <p className="text-lg text-neutral-300 leading-relaxed mb-4">
        Our mission is to foster a globally collaborative space where software developers can learn from each other's expertise, find answers to complex coding questions, and establish professional reputation.
      </p>
      <p className="text-lg text-neutral-300 leading-relaxed">
        Whether you are beginning your programming journey or are a seasoned software architect, CodeQuery is the place to share your insights and build the future together.
      </p>
    </div>
  );
}
