import Link from "next/link";
import { wordsOfTruthTopics } from "@/data/words-of-truth";
import { BookOpen, ChevronRight } from "lucide-react";

export const metadata = {
  title: "Words of Truth | KJV Bible Q&A by Topic",
  description:
    "24 KJV Bible teaching topics (Q&A) for discussing and spreading words of truth — by audience, situation, and knowledge level. Format from kjv-faith-ai.",
};

const categories = Array.from(
  new Set(wordsOfTruthTopics.map((t) => t.category))
).sort();

export default function WordsOfTruthPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
          Words of Truth
        </h1>
        <p className="mt-2 text-lg text-zinc-600">
          24 KJV Bible Q&A topics for discussing and spreading words of truth —
          by audience, situation, and level of Bible knowledge.
        </p>
        <p className="mt-1 text-sm text-zinc-500">
          Format and style reference:{" "}
          <a
            href="https://github.com/henrynkoh/kjv-faith-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-600 underline hover:text-violet-800"
          >
            kjv-faith-ai
          </a>
        </p>
      </div>

      <section className="rounded-2xl border border-violet-200/70 bg-violet-50/40 p-6">
        <h2 className="text-lg font-semibold text-zinc-900">
          Categories ({categories.length})
        </h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <span
              key={cat}
              className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-violet-800 ring-1 ring-violet-200/60"
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold text-zinc-900">
          All Topics ({wordsOfTruthTopics.length})
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wordsOfTruthTopics.map((topic) => (
            <li key={topic.id}>
              <Link
                href={`/words-of-truth/${topic.id}`}
                className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-md transition hover:border-violet-300 hover:shadow-lg hover:ring-2 hover:ring-violet-200/50"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wide text-violet-600">
                  {topic.category}
                </span>
                <h3 className="mt-2 font-semibold text-zinc-900 line-clamp-3">
                  {topic.question}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-violet-700">
                  <BookOpen className="h-4 w-4" />
                  Read &amp; get prompt
                  <ChevronRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
