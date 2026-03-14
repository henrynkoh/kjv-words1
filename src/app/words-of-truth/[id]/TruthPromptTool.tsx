"use client";

import { useMemo, useState } from "react";
import { Copy } from "lucide-react";
import type { WordsOfTruthTopic } from "@/data/types";

type AudienceLevel =
  | "nonBeliever"
  | "newBeliever"
  | "matureBeliever"
  | "churchSchoolTeacher"
  | "seminaryStudent"
  | "theologian"
  | "pastor"
  | "otherReligiousLeader";
type Situation =
  | "evangelism"
  | "doubt"
  | "suffering"
  | "discipleship"
  | "general";
type KnowledgeLevel = "low" | "medium" | "high";

const audienceLabels: Record<AudienceLevel, string> = {
  nonBeliever: "Non-believer / seeking",
  newBeliever: "New believer",
  matureBeliever: "Mature believer",
  churchSchoolTeacher: "Church school teacher",
  seminaryStudent: "Seminary student",
  theologian: "Theologian",
  pastor: "Pastor",
  otherReligiousLeader: "Other religious leader",
};

const situationLabels: Record<Situation, string> = {
  evangelism: "Evangelism",
  doubt: "Doubt or confusion",
  suffering: "Suffering or grief",
  discipleship: "Discipleship / teaching",
  general: "General discussion",
};

const knowledgeLabels: Record<KnowledgeLevel, string> = {
  low: "Little Bible knowledge",
  medium: "Some Bible knowledge",
  high: "Deep Bible knowledge",
};

export function TruthPromptTool({ topic }: { topic: WordsOfTruthTopic }) {
  const [audienceLevel, setAudienceLevel] =
    useState<AudienceLevel>("nonBeliever");
  const [situation, setSituation] = useState<Situation>("general");
  const [knowledgeLevel, setKnowledgeLevel] =
    useState<KnowledgeLevel>("medium");
  const [copyFeedback, setCopyFeedback] = useState(false);

  const generatedPrompt = useMemo(() => {
    const parts: string[] = [
      `Topic / Question: ${topic.question}`,
      `Category: ${topic.category}`,
      "",
      `Audience: ${audienceLabels[audienceLevel]}`,
      `Situation: ${situationLabels[situation]}`,
      `Bible knowledge level: ${knowledgeLabels[knowledgeLevel]}`,
      "",
      "Using the following KJV Bible teaching content, explain and apply this truth in a way that fits the audience, situation, and knowledge level above. Where helpful, include key verses (KJV) and a short prayer or application.",
      "",
      "--- Teaching content ---",
      "",
      topic.content,
    ];
    return parts.join("\n");
  }, [topic, audienceLevel, situation, knowledgeLevel]);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 2000);
    } catch {
      const ta = document.querySelector<HTMLTextAreaElement>(
        "#words-of-truth-prompt"
      );
      ta?.select();
    }
  };

  return (
    <div className="rounded-2xl border-2 border-violet-200/80 bg-gradient-to-br from-white to-violet-50/40 p-6 shadow-lg sm:p-8">
      <h2 className="text-lg font-bold tracking-tight text-zinc-900">
        Generate AI prompt for this topic
      </h2>
      <p className="mt-1 text-sm text-zinc-600">
        Choose audience, situation, and Bible knowledge level. Copy the prompt
        and paste it into ChatGPT, Claude, or another AI to get a tailored
        explanation or discussion guide.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="space-y-1">
          <label className="block text-xs font-medium text-zinc-500">
            Audience
          </label>
          <select
            value={audienceLevel}
            onChange={(e) =>
              setAudienceLevel(e.target.value as AudienceLevel)
            }
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
          >
            {(Object.keys(audienceLabels) as AudienceLevel[]).map((k) => (
              <option key={k} value={k}>
                {audienceLabels[k]}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="block text-xs font-medium text-zinc-500">
            Situation
          </label>
          <select
            value={situation}
            onChange={(e) => setSituation(e.target.value as Situation)}
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
          >
            {(Object.keys(situationLabels) as Situation[]).map((k) => (
              <option key={k} value={k}>
                {situationLabels[k]}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="block text-xs font-medium text-zinc-500">
            Bible knowledge
          </label>
          <select
            value={knowledgeLevel}
            onChange={(e) =>
              setKnowledgeLevel(e.target.value as KnowledgeLevel)
            }
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
          >
            {(Object.keys(knowledgeLabels) as KnowledgeLevel[]).map((k) => (
              <option key={k} value={k}>
                {knowledgeLabels[k]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-500">
          Prompt (includes full teaching content)
        </span>
        <button
          type="button"
          onClick={copyPrompt}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
            copyFeedback
              ? "bg-emerald-100 text-emerald-800"
              : "bg-violet-100 text-violet-800 hover:bg-violet-200"
          }`}
        >
          <Copy className="h-4 w-4" />
          {copyFeedback ? "Copied!" : "Copy prompt"}
        </button>
      </div>
      <textarea
        id="words-of-truth-prompt"
        className="mt-3 min-h-[200px] w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs leading-relaxed text-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
        value={generatedPrompt}
        readOnly
      />
    </div>
  );
}
