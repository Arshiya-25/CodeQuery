import React from "react";

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 pb-20 pt-36">
      <h1 className="mb-6 text-4xl font-bold bg-linear-to-b from-[#ffd319] via-[#ff2975] to-[#8c1eff] bg-clip-text text-transparent">
        Privacy Policy
      </h1>
      <p className="text-neutral-300 mb-6">
        Last updated: June 23, 2026
      </p>
      
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">1. Information We Collect</h2>
        <p className="text-neutral-400 leading-relaxed">
          We collect basic user profile information, such as your name, email address, and profile settings when you register an account. We also store question and answer content you explicitly post on RiverFlow.
        </p>

        <h2 className="text-2xl font-semibold text-white">2. How We Use Your Information</h2>
        <p className="text-neutral-400 leading-relaxed">
          Your information is used to personalize your experience, operate your developer profile, compute your reputation points, and facilitate collaboration inside our forum. We do not sell or monetize your data.
        </p>

        <h2 className="text-2xl font-semibold text-white">3. Security</h2>
        <p className="text-neutral-400 leading-relaxed">
          We store your information securely utilizing Appwrite's robust auth and permission controls. However, remember that no method of transmission over the Internet is 100% secure.
        </p>
      </section>
    </div>
  );
}
