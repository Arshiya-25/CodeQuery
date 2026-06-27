import HeroSection from "./components/HeroSection";
import LatestQuestions from "./components/LatestQuestions";
import TopContributers from "./components/TopContributers";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <HeroSection />
      <div className="container mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-6 text-white">
            Latest Questions
          </h2>
          <LatestQuestions />
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-6 text-white">
            Top Contributors
          </h2>
          <TopContributers />
        </div>
      </div>
    </div>
  );
}
