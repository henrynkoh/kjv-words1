import Link from "next/link";
import { notFound } from "next/navigation";
import { wordsOfTruthTopics } from "@/data/words-of-truth";
import { ChevronLeft, BookOpen } from "lucide-react";
import { TruthPromptTool } from "./TruthPromptTool";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return wordsOfTruthTopics.map((t) => ({ id: t.id }));
}

export default async function WordsOfTruthTopicPage({ params }: Props) {
  const { id } = await params;
  const topic = wordsOfTruthTopics.find((t) => t.id === id);
  if (!topic) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/words-of-truth"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-violet-700 hover:text-violet-900"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Words of Truth
      </Link>

      <header className="mb-8">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-violet-600">
          {topic.category}
        </span>
        <h1 className="mt-2 flex items-center gap-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
          <BookOpen className="h-8 w-8 text-violet-600" />
          {topic.question}
        </h1>
      </header>

      <article className="prose prose-zinc max-w-none rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="whitespace-pre-line text-sm leading-relaxed text-zinc-800 sm:text-base">
          {topic.content}
        </div>
      </article>

      <section className="mt-10">
        <TruthPromptTool topic={topic} />
      </section>
    </div>
  );
}
