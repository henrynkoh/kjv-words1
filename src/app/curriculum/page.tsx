import Link from "next/link";
import { curriculumWeeks } from "@/data/curriculum-law-grace";
import { introAnnouncement, tableOfContents } from "@/data/curriculum-program";
import { BookOpen, FileText, HelpCircle, Megaphone, ClipboardList, CalendarDays } from "lucide-react";

export const metadata = {
  title: "4-Week Curriculum | Law vs Grace · Rightly Dividing the Word",
  description:
    "KJV Bible study curriculum: Law vs Grace, Kingdom vs Grace Gospel, Paul's ministry. Scripture-only, 40 verses, 4 weeks, Seattle meetup.",
};

export default function CurriculumPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
          A Journey into Grace
        </h1>
        <p className="mt-2 text-lg text-zinc-600">
          Rightly Dividing the Word: 4-Week KJV Bible Study (Law vs Grace · Seattle)
        </p>
      </div>

      <section id="intro" className="scroll-mt-24 space-y-6 rounded-2xl border border-violet-200/70 bg-violet-50/40 p-6">
        <h2 className="text-xl font-semibold text-zinc-900">Introduction</h2>
        <div className="whitespace-pre-line text-sm leading-relaxed text-zinc-700">
          {introAnnouncement}
        </div>
      </section>

      <section id="principles" className="mt-10 scroll-mt-24 rounded-2xl border border-amber-200/60 bg-amber-50/40 p-6">
        <h2 className="text-lg font-semibold text-zinc-900">Core Principles</h2>
        <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-zinc-700">
          <li>Scripture only — no man-made articles, books, or commentaries</li>
          <li>Scripture compares to scripture</li>
          <li>Jesus Christ as the cornerstone of the Church, His body</li>
          <li>Paul as the master builder; followers must build carefully on the foundation</li>
          <li>Grace gospel only at this time</li>
          <li>Reward at the Judgment Seat of Christ according to works in the flesh</li>
        </ul>
      </section>

      <section id="toc" className="mt-12">
        <h2 className="mb-4 text-xl font-semibold text-zinc-900">Table of Contents</h2>
        <nav className="grid gap-2 sm:grid-cols-2">
          {tableOfContents.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-800 shadow-sm transition hover:border-violet-300 hover:bg-violet-50/60 hover:text-violet-800"
            >
              {item.id.startsWith("week") ? (
                <BookOpen className="h-4 w-4 text-violet-600" />
              ) : item.id === "quizzes" ? (
                <ClipboardList className="h-4 w-4 text-amber-600" />
              ) : item.id === "about" ? (
                <FileText className="h-4 w-4 text-emerald-600" />
              ) : item.id === "promo" ? (
                <Megaphone className="h-4 w-4 text-rose-600" />
              ) : (
                <HelpCircle className="h-4 w-4 text-zinc-500" />
              )}
              {item.label}
            </Link>
          ))}
        </nav>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-semibold text-zinc-900">Weekly Studies</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {curriculumWeeks.map((w) => (
            <Link
              key={w.week}
              href={`/curriculum/week/${w.week}`}
              className="block rounded-2xl border border-zinc-200 bg-white p-5 shadow-md transition hover:border-violet-300 hover:shadow-lg"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-violet-600">
                Week {w.week}
              </span>
              <h3 className="mt-1 font-semibold text-zinc-900">{w.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-zinc-600">{w.intro}</p>
              <p className="mt-3 text-xs text-zinc-500">
                {w.verses.length} verses · {w.discussionPoints.length} discussion points
              </p>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-4">
        <Link
          href="/timelines"
          className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-200"
        >
          <CalendarDays className="h-4 w-4" />
          Study Timelines
        </Link>
        <Link
          href="/curriculum/quizzes"
          className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800 hover:bg-amber-200"
        >
          <ClipboardList className="h-4 w-4" />
          Quizzes (4 × 10)
        </Link>
        <Link
          href="/curriculum/about"
          className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-800 hover:bg-emerald-200"
        >
          <FileText className="h-4 w-4" />
          About the Program
        </Link>
        <Link
          href="/curriculum/promo"
          className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-2 text-sm font-medium text-rose-800 hover:bg-rose-200"
        >
          <Megaphone className="h-4 w-4" />
          Promotion & Outreach
        </Link>
      </div>
    </div>
  );
}
