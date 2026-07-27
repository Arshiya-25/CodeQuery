import React from "react";

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 pb-20 pt-36">
      <h1 className="mb-6 text-4xl font-bold bg-linear-to-b from-[#ffd319] via-[#ff2975] to-[#8c1eff] bg-clip-text text-transparent">
        Terms of Service
      </h1>
      <p className="text-neutral-300 mb-6">
        Last updated: June 23, 2026
      </p>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">1. Acceptance of Terms</h2>
        <p className="text-neutral-400 leading-relaxed">
          By registering for or using CodeQuery, you agree to comply with and be bound by these Terms of Service.
        </p>

        <h2 className="text-2xl font-semibold text-white">2. Content Guidelines</h2>
        <p className="text-neutral-400 leading-relaxed">
          You retain ownership of the questions, code answers, and comments you publish. However, you grant CodeQuery a worldwide license to display and distribute this content so other developers can learn from it.
        </p>

        <h2 className="text-2xl font-semibold text-white">3. Prohibited Conduct</h2>
        <p className="text-neutral-400 leading-relaxed">
          We prohibit post manipulation, harassment, spam, and posting of copyright-infringing source code. Users violating these rules will have their accounts and reputation points deleted.
        </p>
      </section>
    </div>
  );
}
