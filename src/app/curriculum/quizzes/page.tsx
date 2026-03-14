"use client";

import { useState } from "react";
import Link from "next/link";
import { allQuizSets } from "@/data/curriculum-quizzes";
import { ChevronLeft, Check, X } from "lucide-react";

export default function QuizzesPage() {
  const [selectedSet, setSelectedSet] = useState<1 | 2 | 3 | 4>(1);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [showAnswers, setShowAnswers] = useState(false);

  const set = allQuizSets.find((s) => s.group === selectedSet)!;
  const score = set.questions.filter(
    (q) => userAnswers[q.id] === q.correctIndex
  ).length;
  const total = set.questions.length;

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
        Quizzes
      </h1>
      <p className="mt-2 text-zinc-600">
        4 sets of 10 multiple-choice questions (one per curriculum group).
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {([1, 2, 3, 4] as const).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => {
              setSelectedSet(n);
              setUserAnswers({});
              setShowAnswers(false);
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              selectedSet === n
                ? "bg-violet-600 text-white"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
            }`}
          >
            Set {n}
          </button>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold text-zinc-900">{set.title}</h2>
        <div className="mt-6 space-y-6">
          {set.questions.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
            >
              <p className="font-medium text-zinc-900">
                {idx + 1}. {q.question}
              </p>
              <ul className="mt-3 space-y-2">
                {q.options.map((opt, i) => (
                  <li key={i}>
                    <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-zinc-100 p-3 hover:bg-zinc-50">
                      <input
                        type="radio"
                        name={q.id}
                        checked={userAnswers[q.id] === i}
                        onChange={() =>
                          setUserAnswers((prev) => ({ ...prev, [q.id]: i }))
                        }
                        className="h-4 w-4 border-zinc-300 text-violet-600"
                      />
                      <span className="text-sm text-zinc-800">{opt}</span>
                      {showAnswers && (
                        <>
                          {i === q.correctIndex ? (
                            <Check className="h-5 w-5 shrink-0 text-emerald-600" />
                          ) : userAnswers[q.id] === i ? (
                            <X className="h-5 w-5 shrink-0 text-rose-600" />
                          ) : null}
                        </>
                      )}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setShowAnswers((v) => !v)}
          className="rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800 hover:bg-amber-200"
        >
          {showAnswers ? "Hide answers" : "Show answers"}
        </button>
        {Object.keys(userAnswers).length === total && (
          <span className="text-sm font-medium text-zinc-700">
            Score: {score} / {total}
          </span>
        )}
      </div>
    </div>
  );
}
