import QuestionForm from "@/components/QuestionForm";
import React from "react";

export default function AskQuestionPage() {
  return (
    <div className="block pb-20 pt-32 bg-black min-h-screen text-white">
      <div className="container mx-auto px-4">
        <h1 className="mb-10 mt-4 text-2xl font-bold text-white">Ask a public question</h1>

        <div className="flex flex-wrap md:flex-row-reverse">
          <div className="w-full md:w-1/3"></div>
          <div className="w-full md:w-2/3">
            <QuestionForm />
          </div>
        </div>
      </div>
    </div>
  );
}
