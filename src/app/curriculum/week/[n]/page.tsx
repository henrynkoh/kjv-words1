import Link from "next/link";
import { notFound } from "next/navigation";
import { curriculumWeeks } from "@/data/curriculum-law-grace";
import { ChevronLeft, BookOpen } from "lucide-react";

type Props = { params: Promise<{ n: string }> };

export async function generateStaticParams() {
  return [{ n: "1" }, { n: "2" }, { n: "3" }, { n: "4" }];
}

export default async function WeekPage({ params }: Props) {
  const { n } = await params;
  const num = parseInt(n, 10);
  if (Number.isNaN(num) || num < 1 || num > 4) notFound();
  const week = curriculumWeeks.find((w) => w.week === num);
  if (!week) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/curriculum"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-violet-700 hover:text-violet-900"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Curriculum
      </Link>

      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-wide text-violet-600">
          Week {week.week}
        </span>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-zinc-900">
          {week.title}
        </h1>
        <p className="mt-4 whitespace-pre-line text-zinc-700">{week.intro}</p>
      </div>

      <section className="space-y-8">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
          <BookOpen className="h-5 w-5 text-violet-600" />
          Key Verses ({week.verses.length})
        </h2>
        {week.verses.map((v) => (
          <article
            key={v.id}
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
          >
            <div className="font-semibold text-violet-800">{v.reference}</div>
            <blockquote className="mt-2 border-l-4 border-violet-200 pl-4 text-zinc-800">
              {v.kjv}
            </blockquote>
            <p className="mt-2 text-sm text-zinc-700">
              <span className="font-medium text-zinc-600">흠정역:</span> {v.korean}
            </p>
            <p className="mt-3 text-sm italic text-zinc-600">
              <span className="font-medium text-zinc-500">Key passage:</span> {v.keyPassage}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-12 rounded-2xl border border-amber-200/70 bg-amber-50/40 p-6">
        <h2 className="text-lg font-semibold text-zinc-900">Discussion Points</h2>
        <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-zinc-700">
          {week.discussionPoints.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </section>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/curriculum"
          className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-800 hover:bg-violet-200"
        >
          <ChevronLeft className="h-4 w-4" />
          Curriculum
        </Link>
        {num > 1 && (
          <Link
            href={`/curriculum/week/${num - 1}`}
            className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-200"
          >
            Week {num - 1}
          </Link>
        )}
        {num < 4 && (
          <Link
            href={`/curriculum/week/${num + 1}`}
            className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-200"
          >
            Week {num + 1}
          </Link>
        )}
        <Link
          href="/curriculum/quizzes"
          className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800 hover:bg-amber-200"
        >
          Quizzes
        </Link>
      </div>
    </div>
  );
}
