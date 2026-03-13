"use client";

import { useMemo, useState } from "react";
import { topics } from "@/data/topics";

type AudienceLevel = "nonBeliever" | "newBeliever" | "matureBeliever";
type Situation =
  | "evangelism"
  | "doubt"
  | "suffering"
  | "discipleship"
  | "general";
type KnowledgeLevel = "low" | "medium" | "high";

export default function Home() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    topics[0]?.id ?? "",
  );
  const [audienceLevel, setAudienceLevel] =
    useState<AudienceLevel>("nonBeliever");
  const [situation, setSituation] = useState<Situation>("general");
  const [knowledgeLevel, setKnowledgeLevel] = useState<KnowledgeLevel>("medium");

  const currentTopic = useMemo(
    () => topics.find((t) => t.id === selectedTopicId) ?? topics[0],
    [selectedTopicId],
  );

  const generatedPrompt = useMemo(() => {
    if (!currentTopic) return "";

    const audienceLabel: Record<AudienceLevel, string> = {
      nonBeliever: "복음과 구원을 잘 모르는 사람",
      newBeliever: "막 믿기 시작한 새신자",
      matureBeliever: "성경을 오래 공부한 성도",
    };

    const situationLabel: Record<Situation, string> = {
      evangelism: "복음을 전해야 하는 상황",
      doubt: "의심과 혼란 가운데 있는 상황",
      suffering: "고난과 아픔 가운데 있는 상황",
      discipleship: "제자훈련과 양육의 상황",
      general: "일반적인 권면과 나눔의 상황",
    };

    const knowledgeLabel: Record<KnowledgeLevel, string> = {
      low: "성경을 거의 모르는 수준",
      medium: "성경을 어느 정도 알고 있는 수준",
      high: "성경과 교리를 깊이 아는 수준",
    };

    const versesSummary = currentTopic.verses
      .map((v) => `${v.reference}\nKJV: ${v.kjv}\nKorean: ${v.korean}`)
      .join("\n\n");

    return [
      `주제: ${currentTopic.title} (${currentTopic.category})`,
      currentTopic.promptKo,
      "",
      `대상: ${audienceLabel[audienceLevel] ?? "일반적인 사람"}`,
      `상황: ${situationLabel[situation]}`,
      `성경 지식 수준: ${knowledgeLabel[knowledgeLevel]}`,
      "",
      "아래 말씀들을 바탕으로, 대상에게 가장 이해하기 쉬운 말로 진리를 설명하고, 필요하다면 기도문도 포함하여 작성하라.",
      "",
      versesSummary,
    ].join("\n");
  }, [currentTopic, audienceLevel, situation, knowledgeLevel]);

  return (
    <div className="relative">
      <div className="grid gap-6 md:grid-cols-[220px_minmax(0,1fr)]">
        {/* Left navigation sidebar */}
        <aside className="hidden md:block">
          <nav className="sticky top-4 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-zinc-200 bg-gradient-to-b from-zinc-900 via-zinc-800 to-zinc-700 p-3 text-xs text-zinc-100 shadow-lg">
            <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
              Sections
            </div>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="#overview"
                  className="block rounded-lg px-2 py-1.5 hover:bg-zinc-100/10"
                >
                  개요 · Overview
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="block rounded-lg px-2 py-1.5 hover:bg-zinc-100/10"
                >
                  기능 · Features
                </a>
              </li>
              <li>
                <a
                  href="#tool"
                  className="block rounded-lg px-2 py-1.5 hover:bg-zinc-100/10"
                >
                  실시간 도구 · Live Tool
                </a>
              </li>
              <li>
                <a
                  href="#topics"
                  className="block rounded-lg px-2 py-1.5 hover:bg-zinc-100/10"
                >
                  토픽 미리보기 · Topics
                </a>
              </li>
              <li>
                <a
                  href="#how-to-use"
                  className="block rounded-lg px-2 py-1.5 hover:bg-zinc-100/10"
                >
                  사용법 · How To Use
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main scrollable content */}
        <div className="space-y-10">
          {/* Hero / Overview */}
          <section
            id="overview"
            className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-br from-sky-50 via-indigo-50 to-amber-50 p-6 shadow-sm"
          >
            <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl space-y-3">
                <p className="inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-700 shadow-sm">
                  KJV · 흠정역 · AI Prompt
                </p>
                <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 md:text-3xl">
                  말씀을 바르게 나누는
                  <span className="ml-1 bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
                    KJV Words of Truth
                  </span>
                </h1>
                <p className="text-sm text-zinc-700 md:text-[15px]">
                  KJV와 흠정역 구절을 주제별로 정리하고, 대상·상황·성경 지식
                  수준에 맞게 AI에게 던질 수 있는 프롬프트를 자동으로
                  만들어 줍니다.
                </p>
                <p className="text-xs text-zinc-500">
                  이 페이지에서 모든 콘텐츠를 한눈에 보고, 아래로 스크롤하며
                  기능과 사용법, 실제 도구까지 바로 경험해 보세요.
                </p>
              </div>
              <div className="mt-4 flex w-full flex-col gap-2 rounded-2xl bg-white/90 p-3 text-xs text-zinc-700 shadow-md md:mt-0 md:max-w-xs">
                <div className="font-semibold text-zinc-900">
                  빠른 시작 · Quick Start
                </div>
                <ol className="list-decimal pl-4">
                  <li>왼쪽(또는 아래)의 섹션을 눌러 살펴보고</li>
                  <li>아래로 내려가 “실시간 도구” 섹션에서</li>
                  <li>주제와 대상/상황/지식 수준을 선택한 뒤</li>
                  <li>프롬프트를 복사해 AI 도구에 붙여넣으세요.</li>
                </ol>
              </div>
            </div>
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sky-300/40 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 right-10 h-28 w-28 rounded-full bg-amber-300/40 blur-3xl" />
          </section>

          {/* Features */}
          <section
            id="features"
            className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
              기능 · Features
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              이 프로젝트가 제공하는 핵심 기능들을 한눈에 정리했습니다.
            </p>
            <div className="mt-4 grid gap-3 text-xs md:grid-cols-3">
              <div className="rounded-2xl bg-gradient-to-br from-sky-50 to-sky-100 p-3">
                <div className="text-[11px] font-semibold text-sky-800">
                  Topic-based Study
                </div>
                <p className="mt-1 text-sky-900/80">
                  “생명과 선택”, “좁은 문”, “거짓 사역자 분별”, “박해와 성도의
                  생활” 등 핵심 토픽으로 말씀을 정리합니다.
                </p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-indigo-100 p-3">
                <div className="text-[11px] font-semibold text-indigo-800">
                  KJV + 흠정역
                </div>
                <p className="mt-1 text-indigo-900/80">
                  각 구절을 KJV와 흠정역으로 함께 보여 주어, 원문과 번역을 한
                  번에 비교할 수 있습니다.
                </p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100 p-3">
                <div className="text-[11px] font-semibold text-amber-800">
                  Audience-aware Prompts
                </div>
                <p className="mt-1 text-amber-900/80">
                  불신자, 새신자, 성도, 사역자 등 대상과 상황, 성경 지식
                  수준에 따라 AI 프롬프트가 자동으로 달라집니다.
                </p>
              </div>
            </div>
          </section>

          {/* Live Tool */}
          <section id="tool" className="space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
                  실시간 도구 · Live Tool
                </h2>
                <p className="mt-1 text-xs text-zinc-500">
                  바로 아래에서 토픽을 선택하고, 대상/상황에 맞는 프롬프트를
                  생성해 보세요.
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-[minmax(0,260px)_minmax(0,1fr)]">
              <section className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-zinc-900">
                    주제 선택
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500">
                    한국어 설명과 KJV/흠정역 본문이 함께 제공되는 주제들을
                    선택해 보세요.
                  </p>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto pr-1 text-sm">
                  {topics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopicId(topic.id)}
                      className={`w-full rounded-xl border px-3 py-2 text-left transition ${
                        topic.id === currentTopic?.id
                          ? "border-zinc-900 bg-zinc-900 text-zinc-50 shadow-sm"
                          : "border-zinc-200 bg-white text-zinc-900 hover:border-sky-400 hover:bg-sky-50"
                      }`}
                    >
                      <div className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
                        {topic.category}
                      </div>
                      <div className="text-sm font-semibold">{topic.title}</div>
                      <div
                        className={`mt-1 line-clamp-2 text-xs ${
                          topic.id === currentTopic?.id
                            ? "text-zinc-100/90"
                            : "text-zinc-500"
                        }`}
                      >
                        {topic.promptKo}
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              <section className="flex flex-col gap-4">
                <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                  <h3 className="text-sm font-semibold tracking-tight text-zinc-900">
                    대상 / 상황 설정
                  </h3>

                  <div className="mt-3 grid gap-3 text-xs md:grid-cols-3">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-medium text-zinc-500">
                        대상
                      </label>
                      <select
                        value={audienceLevel}
                        onChange={(e) =>
                          setAudienceLevel(e.target.value as AudienceLevel)
                        }
                        className="w-full rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
                      >
                        <option value="nonBeliever">
                          불신자 / 복음을 모르는 사람
                        </option>
                        <option value="newBeliever">
                          새신자 / 막 믿기 시작한 사람
                        </option>
                        <option value="matureBeliever">
                          성숙한 성도 / 사역자
                        </option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-medium text-zinc-500">
                        상황
                      </label>
                      <select
                        value={situation}
                        onChange={(e) =>
                          setSituation(e.target.value as Situation)
                        }
                        className="w-full rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
                      >
                        <option value="general">일반적인 권면</option>
                        <option value="evangelism">전도 / 복음 제시</option>
                        <option value="doubt">의심 / 혼란</option>
                        <option value="suffering">고난 / 아픔</option>
                        <option value="discipleship">제자훈련 / 양육</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-medium text-zinc-500">
                        성경 지식 수준
                      </label>
                      <select
                        value={knowledgeLevel}
                        onChange={(e) =>
                          setKnowledgeLevel(e.target.value as KnowledgeLevel)
                        }
                        className="w-full rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
                      >
                        <option value="low">성경을 거의 모름</option>
                        <option value="medium">기본 내용은 알고 있음</option>
                        <option value="high">교리와 시대 구분까지 잘 앎</option>
                      </select>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-zinc-500">
                    이 설정은 아래 AI 프롬프트 제안문 생성에 반영됩니다. 필요하면
                    복사하여 사용 중인 AI 도구에 붙여넣어 활용할 수 있습니다.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                    <h3 className="text-sm font-semibold tracking-tight text-zinc-900">
                      선택된 주제의 말씀 (KJV &amp; 흠정역)
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">
                      {currentTopic?.promptKo}
                    </p>

                    <div className="mt-3 space-y-3 text-xs">
                      {currentTopic?.verses.map((verse) => (
                        <div
                          key={verse.id}
                          className="rounded-xl border border-zinc-100 bg-zinc-50 px-3 py-2"
                        >
                          <div className="text-[11px] font-semibold text-zinc-700">
                            {verse.reference}
                          </div>
                          <div className="mt-1 whitespace-pre-wrap text-[11px] text-zinc-900">
                            <span className="font-semibold text-zinc-600">
                              KJV:
                            </span>{" "}
                            {verse.kjv}
                          </div>
                          <div className="mt-1 whitespace-pre-wrap text-[11px] text-zinc-900">
                            <span className="font-semibold text-zinc-600">
                              흠정역:
                            </span>{" "}
                            {verse.korean}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                    <h3 className="text-sm font-semibold tracking-tight text-zinc-900">
                      AI 대화를 위한 프롬프트 제안
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">
                      아래 내용을 복사하여 원하는 AI 도구(예: ChatGPT, Claude 등)에
                      붙여넣고, 대상과 상황에 맞게 말씀을 풀어달라고 요청할 수
                      있습니다.
                    </p>

                    <textarea
                      className="mt-3 flex-1 min-h-[220px] resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-[11px] leading-relaxed text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
                      value={generatedPrompt}
                      readOnly
                    />

                    <p className="mt-2 text-[11px] text-zinc-500">
                      * 이 도구 자체는 외부 API를 호출하지 않고, 프롬프트 작성과
                      말씀 정리에 집중합니다.
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </section>

          {/* Topics preview */}
          <section
            id="topics"
            className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
              토픽 미리보기 · Topics
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              현재 포함된 주제들을 간단히 훑어보고, 어떤 방향으로 확장할지
              아이디어를 얻을 수 있습니다.
            </p>
            <div className="mt-4 grid gap-3 text-xs md:grid-cols-3">
              {topics.map((topic) => (
                <div
                  key={topic.id}
                  className="rounded-2xl border border-zinc-100 bg-zinc-50/80 p-3"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
                    {topic.category}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-zinc-900">
                    {topic.title}
                  </div>
                  <div className="mt-1 line-clamp-3 text-[11px] text-zinc-600">
                    {topic.promptKo}
                  </div>
                  <div className="mt-2 text-[10px] text-zinc-500">
                    포함 구절 수: {topic.verses.length}개
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* How to use */}
          <section
            id="how-to-use"
            className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
              사용법 · How To Use
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              GitHub README와 동일한 흐름을, 화면에서 바로 확인할 수 있도록
              정리했습니다.
            </p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-4 text-xs text-zinc-700">
              <li>왼쪽(또는 상단)의 섹션 링크로 전체 구조를 훑어봅니다.</li>
              <li>“실시간 도구” 섹션으로 이동합니다.</li>
              <li>왼쪽에서 관심 있는 주제를 선택합니다.</li>
              <li>오른쪽에서 대상, 상황, 성경 지식 수준을 선택합니다.</li>
              <li>
                아래 textarea에 생성된 프롬프트를 복사해 ChatGPT/Claude 등
                원하는 AI 도구에 붙여넣습니다.
              </li>
              <li>
                생성된 설명/기도문/적용을 검토하고, 필요하면 수정하여
                전도/설교/성경공부/블로그/뉴스레터 등에 활용합니다.
              </li>
            </ol>
          </section>
        </div>
      </div>

      {/* Bottom-right GitHub shortcut */}
      <a
        href="https://github.com/henrynkoh/kjv-words-1"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-50 shadow-lg ring-1 ring-white/10 hover:bg-zinc-700"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        View on GitHub
      </a>
    </div>
  );
}

