import Link from "next/link";
import {
  purposeStatement,
  backgroundStatement,
  expectedOutcomes,
  methodologyStatement,
} from "@/data/curriculum-program";
import { ChevronLeft } from "lucide-react";

export const metadata = {
  title: "About the Program | Law vs Grace Curriculum",
  description:
    "Purpose, background, methodology, and expected outcomes of the 4-week KJV Bible study on rightly dividing the word.",
};

export default function AboutPage() {
  const sections = [
    { title: "Purpose Statement", content: purposeStatement },
    { title: "Background Statement", content: backgroundStatement },
    { title: "Expected Output & Consequences", content: expectedOutcomes },
    { title: "Methodology Statement", content: methodologyStatement },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/curriculum"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-violet-700 hover:text-violet-900"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Curriculum
      </Link>

      <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
        About the Program
      </h1>
      <p className="mt-2 text-zinc-600">
        Purpose, background, methodology, and expected outcomes for the 4-week
        Law vs Grace curriculum.
      </p>

      <div className="mt-10 space-y-10">
        {sections.map(({ title, content }) => (
          <section
            key={title}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-zinc-900">{title}</h2>
            <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-700">
              {content}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
