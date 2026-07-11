import { topics } from "@/topics/registry";
import { CATEGORY_LABEL, type TopicCategory } from "@/topics/types";
import { TopicCard } from "@/components/TopicCard";

const CATEGORIES: TopicCategory[] = ["classical-ml", "deep-learning-nlp"];

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-semibold text-white">AI Learning Hub</h1>
      <p className="mt-2 max-w-2xl text-white/60">
        Interactive, animated explanations of core machine learning and deep
        learning concepts. Pick a topic to get started.
      </p>

      {CATEGORIES.map((category) => {
        const items = topics.filter((t) => t.meta.category === category);
        if (items.length === 0) return null;
        return (
          <section key={category} className="mt-10">
            <h2 className="text-lg font-medium text-white/80">
              {CATEGORY_LABEL[category]}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {items.map((t) => (
                <TopicCard key={t.meta.slug} meta={t.meta} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
