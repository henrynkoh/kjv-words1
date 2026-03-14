import Link from "next/link";
import {
  actsTimeline,
  actsTimelineNote,
  tribulationTimeline,
  tribulationRemnantNote,
  otTimelineEvents,
  otTimelineCaption,
  biblicalTimelineEvents,
  biblicalTimelineDisclaimer,
  biblicalTimelineQuote,
} from "@/data/timelines";
import { BookOpen, Calendar, Mountain, Scroll, Church } from "lucide-react";

export const metadata = {
  title: "Study Timelines | KJV Words of Truth",
  description:
    "Acts timeline, Tribulation timeline, Old Testament timeline, Biblical (Church Age) timeline. Rightly dividing the word.",
};

export default function TimelinesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900"
        >
          <BookOpen className="h-4 w-4" />
          Home
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900">
          Study Timelines
        </h1>
        <p className="mt-2 text-zinc-600">
          Chronological charts for Acts, Tribulation, Old Testament prophets, and the Church Age. KJV references.
        </p>
      </div>

      <nav className="mb-10 flex flex-wrap gap-2">
        <a href="#acts" className="rounded-full bg-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-800 hover:bg-zinc-300">
          Acts
        </a>
        <a href="#tribulation" className="rounded-full bg-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-800 hover:bg-zinc-300">
          Tribulation
        </a>
        <a href="#ot" className="rounded-full bg-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-800 hover:bg-zinc-300">
          OT Timeline
        </a>
        <a href="#biblical" className="rounded-full bg-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-800 hover:bg-zinc-300">
          Biblical / Church Age
        </a>
      </nav>

      {/* Acts Timeline */}
      <section id="acts" className="scroll-mt-24 mb-14">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="h-5 w-5 text-blue-600" />
          <h2 className="text-xl font-semibold text-zinc-900">Acts Timeline</h2>
        </div>
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50">
                <th className="px-4 py-3 font-semibold text-zinc-800">Date</th>
                <th className="px-4 py-3 font-semibold text-zinc-800">Event</th>
                <th className="px-4 py-3 font-semibold text-zinc-800">Scripture Reference</th>
              </tr>
            </thead>
            <tbody>
              {actsTimeline.map((row, i) => (
                <tr key={i} className="border-b border-zinc-100 hover:bg-zinc-50/50">
                  <td className="px-4 py-2.5 font-medium text-zinc-700">{row.date}</td>
                  <td className="px-4 py-2.5 uppercase tracking-wide text-zinc-800">{row.event}</td>
                  <td className="px-4 py-2.5 text-zinc-600">{row.reference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-center text-xs font-medium italic text-zinc-500">
          {actsTimelineNote}
        </p>
      </section>

      {/* Tribulation Timeline */}
      <section id="tribulation" className="scroll-mt-24 mb-14">
        <div className="flex items-center gap-2 mb-4">
          <Mountain className="h-5 w-5 text-amber-600" />
          <h2 className="text-xl font-semibold text-zinc-900">Tribulation Timeline</h2>
        </div>
        <div className="space-y-6">
          {tribulationTimeline.map((phase, i) => (
            <div
              key={i}
              className="rounded-xl border border-amber-200/60 bg-amber-50/30 p-4 sm:p-5"
            >
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-amber-800">
                {phase.title}
              </h3>
              <ul className="space-y-2">
                {phase.items.map((item, j) => (
                  <li key={j} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
                    <span className="font-medium text-zinc-800">{item.label}</span>
                    <span className="text-xs text-zinc-600 sm:ml-auto">{item.refs}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50/80 p-4 text-sm text-zinc-700">
          <p className="font-medium text-zinc-800">Escaping remnant of Jews</p>
          <p className="mt-1">{tribulationRemnantNote}</p>
        </div>
      </section>

      {/* Old Testament Timeline */}
      <section id="ot" className="scroll-mt-24 mb-14">
        <div className="flex items-center gap-2 mb-4">
          <Scroll className="h-5 w-5 text-emerald-600" />
          <h2 className="text-xl font-semibold text-zinc-900">Old Testament Timeline</h2>
        </div>
        <p className="mb-2 text-sm italic text-zinc-600">Timeline the Old Testament prophets saw</p>
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap gap-x-6 gap-y-4 text-sm">
            {otTimelineEvents.map((e, i) => (
              <div key={i} className="flex flex-col items-center gap-0.5">
                <span className="font-medium text-zinc-800">{e.label}</span>
                <span className="text-xs text-zinc-500">{e.date}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs font-medium text-zinc-500">
            {otTimelineCaption}
          </p>
        </div>
      </section>

      {/* Biblical / Church Age Timeline */}
      <section id="biblical" className="scroll-mt-24 mb-14">
        <div className="flex items-center gap-2 mb-4">
          <Church className="h-5 w-5 text-violet-600" />
          <h2 className="text-xl font-semibold text-zinc-900">Biblical Timeline</h2>
        </div>
        <p className="mb-2 text-sm font-medium text-violet-800">
          Timeline we see today in the Church Age
        </p>
        <p className="mb-4 text-xs italic text-zinc-500">{biblicalTimelineDisclaimer}</p>
        <div className="rounded-xl border border-violet-200/60 bg-violet-50/30 p-4 sm:p-5">
          <div className="flex flex-wrap gap-x-6 gap-y-4 text-sm">
            {biblicalTimelineEvents.map((e, i) => (
              <div key={i} className="flex flex-col items-center gap-0.5">
                <span className="font-medium text-zinc-800">{e.label}</span>
                {e.date !== "—" && <span className="text-xs text-zinc-500">{e.date}</span>}
              </div>
            ))}
          </div>
          <blockquote className="mt-6 border-l-4 border-violet-300 pl-4 text-sm italic text-zinc-700">
            {biblicalTimelineQuote.text}
            <cite className="mt-1 block text-xs not-italic text-violet-700">
              — {biblicalTimelineQuote.ref}
            </cite>
          </blockquote>
        </div>
      </section>

      <div className="flex justify-center pt-4">
        <Link
          href="/curriculum"
          className="rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-800 hover:bg-violet-200"
        >
          4-Week Curriculum →
        </Link>
      </div>
    </div>
  );
}
