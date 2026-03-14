"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { topics } from "@/data/topics";
import Link from "next/link";
import {
  BookOpen,
  Github,
  Sparkles,
  Layers,
  Users,
  Copy,
  ChevronRight,
  Menu,
  BookMarked,
  MessageCircle,
  CalendarDays,
  Zap,
  Scale,
  Heart,
} from "lucide-react";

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

const SECTIONS = [
  { id: "overview", label: "개요", labelEn: "Overview", icon: BookOpen },
  { id: "doctrinal-statement", label: "Doctrinal Statement", labelEn: "Doctrinal Statement", icon: Scale },
  { id: "plan-for-heaven", label: "Plan for Heaven", labelEn: "Plan for Heaven", icon: Heart },
  { id: "features", label: "기능", labelEn: "Features", icon: Sparkles },
  { id: "words-of-truth", label: "Words of Truth", labelEn: "24 Q&A", icon: MessageCircle },
  { id: "curriculum", label: "4주 커리큘럼", labelEn: "Curriculum", icon: BookMarked },
  { id: "timelines", label: "타임라인", labelEn: "Timelines", icon: CalendarDays },
  { id: "functions", label: "주요 기능", labelEn: "Functions", icon: Zap },
  { id: "tool", label: "실시간 도구", labelEn: "Live Tool", icon: Copy },
  { id: "topics", label: "토픽 미리보기", labelEn: "Topics", icon: Layers },
  { id: "how-to-use", label: "사용법", labelEn: "How To Use", icon: ChevronRight },
] as const;

export default function Home() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    topics[0]?.id ?? "",
  );
  const [audienceLevel, setAudienceLevel] =
    useState<AudienceLevel>("nonBeliever");
  const [situation, setSituation] = useState<Situation>("general");
  const [knowledgeLevel, setKnowledgeLevel] = useState<KnowledgeLevel>("medium");
  const [activeSection, setActiveSection] = useState<string>("overview");
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const mainScrollRef = useRef<HTMLDivElement>(null);
  const [scrollRoot, setScrollRoot] = useState<HTMLDivElement | null>(null);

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
      churchSchoolTeacher: "교회학교교사",
      seminaryStudent: "신학생",
      theologian: "신학자",
      pastor: "목회자",
      otherReligiousLeader: "기타종교지도자",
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

    const parts: string[] = [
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
    ];

    if (currentTopic.sayings?.length) {
      parts.push(
        "",
        "--- 한글 요약 문장 (참고) ---",
        currentTopic.sayings.join("\n"),
      );
    }
    if (currentTopic.discussionQuestions?.length) {
      parts.push(
        "",
        "--- 대화·전도 시 던질 수 있는 질문 (참고) ---",
        currentTopic.discussionQuestions.join("\n"),
      );
    }

    return parts.join("\n");
  }, [currentTopic, audienceLevel, situation, knowledgeLevel]);

  // Scroll spy: set active section based on scroll position (use main content as root when available)
  useEffect(() => {
    const root = scrollRoot ?? mainScrollRef.current ?? null;
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean,
    ) as HTMLElement[];
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActiveSection((prev) =>
              entry.target.id ? entry.target.id : prev,
            );
        });
      },
      { root, rootMargin: "-10% 0px -75% 0px", threshold: 0 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [scrollRoot]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 2000);
    } catch {
      // fallback: select and suggest Cmd+C
      const ta = document.querySelector<HTMLTextAreaElement>("#generated-prompt");
      ta?.select();
    }
  };

  return (
    <div className="relative flex min-h-[calc(100vh-7rem)] w-full flex-col lg:flex-row lg:min-h-[calc(100vh-4rem)]">
      {/* Mobile: menu button + horizontal nav */}
      <div className="flex items-center gap-2 border-b border-zinc-200/80 bg-white/95 px-4 py-2 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => setMobileNavOpen((o) => !o)}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-700 transition hover:bg-violet-200"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <nav className="flex flex-1 gap-2 overflow-x-auto py-1">
          {SECTIONS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                scrollTo(id);
                setMobileNavOpen(false);
              }}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                activeSection === id
                  ? "bg-violet-600 text-white shadow-md"
                  : "bg-zinc-100 text-zinc-600 hover:bg-violet-100 hover:text-violet-700"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile drawer: scrollable sidebar */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden
        />
      )}
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 max-w-[85vw] shrink-0 transform overflow-y-auto border-r border-zinc-200 bg-white/98 shadow-xl transition-transform duration-300 ease-out lg:static lg:z-0 lg:block lg:h-auto lg:w-[280px] lg:max-w-none lg:transform-none lg:border-r-0 lg:border-r lg:border-zinc-200/80 lg:shadow-none ${
          mobileNavOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <nav
          className="sticky top-4 flex max-h-[calc(100vh-2rem)] flex-col overflow-y-auto rounded-2xl border-2 border-violet-200/80 bg-gradient-to-b from-white to-violet-50/40 p-3 pb-4 shadow-lg shadow-violet-500/10 backdrop-blur-md lg:mx-3 lg:mt-4 lg:max-h-[calc(100vh-5rem)] lg:border-violet-300/60"
          aria-label="Page sections"
        >
          <div className="mb-3 flex shrink-0 items-center gap-2 px-2">
            <span className="h-1 w-1 rounded-full bg-violet-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-violet-600">
              Navigate
            </span>
          </div>
          <ul className="min-h-0 flex-1 space-y-1 pb-1">
            {SECTIONS.map(({ id, label, labelEn, icon: Icon }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => {
                    scrollTo(id);
                    setMobileNavOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition-all duration-200 ${
                    activeSection === id
                      ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30"
                      : "text-zinc-600 hover:bg-violet-100/80 hover:text-violet-800"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="flex flex-col items-start">
                    <span>{label}</span>
                    <span className={`text-[10px] ${activeSection === id ? "text-white/90" : "text-zinc-500"}`}>
                      {labelEn}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main content: scrollable column with all sections */}
      <div
        ref={(el) => {
          mainScrollRef.current = el;
          if (el && !scrollRoot) setScrollRoot(el);
        }}
        className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden scroll-smooth px-4 py-6 lg:px-8 lg:py-8"
      >
        <div className="mx-auto max-w-5xl space-y-16 pb-32">
          {/* Hero / Overview */}
          <section
            id="overview"
            className="scroll-mt-24 rounded-3xl border-2 border-emerald-200/70 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-8 shadow-xl shadow-emerald-500/10 md:p-10"
          >
            <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl space-y-4">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 shadow-sm ring-1 ring-emerald-200/60">
                  <Sparkles className="h-3.5 w-3.5" />
                  KJV · 흠정역 · AI Prompt
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                  말씀을 바르게 나누는{" "}
                  <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    KJV Words of Truth
                  </span>
                </h1>
                <p className="text-base text-zinc-700 md:text-lg">
                  KJV와 흠정역 구절을 주제별로 정리하고, 대상·상황·성경 지식
                  수준에 맞게 AI에게 던질 수 있는 프롬프트를 자동으로 만들어
                  줍니다.
                </p>
                <p className="text-sm text-zinc-500">
                  <strong className="text-zinc-700">왼쪽 사이드바</strong>에서 섹션을 눌러 이동하고, 아래에서 기능과 실시간 도구를
                  한눈에 경험해 보세요.
                </p>
                <Link
                  href="/curriculum"
                  className="mt-2 inline-flex items-center gap-2 rounded-xl bg-violet-100 px-4 py-2.5 text-sm font-semibold text-violet-800 transition hover:bg-violet-200"
                >
                  <BookMarked className="h-4 w-4" />
                  4-Week Curriculum: Law vs Grace (Seattle)
                </Link>
              </div>
              <div className="flex w-full flex-col gap-3 rounded-2xl bg-white/95 p-4 shadow-lg ring-1 ring-emerald-100 md:max-w-sm">
                <div className="flex items-center gap-2 font-semibold text-zinc-900">
                  <ChevronRight className="h-5 w-5 text-emerald-600" />
                  빠른 시작
                </div>
                <ol className="list-decimal space-y-1.5 pl-4 text-sm text-zinc-700">
                  <li>왼쪽 메뉴에서 섹션을 눌러 이동</li>
                  <li>「실시간 도구」에서 주제·대상·상황 선택</li>
                  <li>생성된 프롬프트 복사 → AI에 붙여넣기</li>
                </ol>
              </div>
            </div>
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-300/30 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 right-20 h-40 w-40 rounded-full bg-cyan-300/30 blur-3xl" />
          </section>

          {/* Doctrinal Statement */}
          <section
            id="doctrinal-statement"
            className="scroll-mt-24 rounded-3xl border-2 border-slate-200/80 bg-gradient-to-br from-slate-50 via-indigo-50/40 to-slate-50 p-8 shadow-xl shadow-slate-500/10 md:p-10"
          >
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 flex items-center gap-2">
              <Scale className="h-6 w-6 text-slate-600" />
              Doctrinal Statement
            </h2>
            <ul className="mt-6 space-y-5 text-sm text-zinc-800">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>We believe in a triune God composed of three persons; God the Father, God the Son, and God the Holy Spirit. All individual personalities, yet functioning as one.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>We believe our Bible is the inerrant Word of God, verbally inspired by the Holy Spirit, and holy men of God wrote without any other resource <cite className="text-slate-600 not-italic">[II Peter 1:21]</cite>.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>We believe Jesus Christ, the son of God, was the creator of everything <cite className="text-slate-600 not-italic">[John 1:1, Colossians 1:16, Hebrews 1:2]</cite>.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>We believe God the Son became the incarnate God in the flesh by way of the virgin birth <cite className="text-slate-600 not-italic">[Galatians 4:4, Matthew 1:23]</cite>.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>We believe the human race began with Adam, perfect and sinless, but after his act of disobedience, precipitated the fall of the whole human race <cite className="text-slate-600 not-italic">[Romans 5:12, Romans 3:23]</cite>.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>We believe God has provided the way back to fellowship with Himself through faith and faith alone in Jesus Christ and his death for our sins, his burial of three days and three nights, and his resurrection in power and glory <cite className="text-slate-600 not-italic">[I Corinthians 15:1-4]</cite>.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>We believe every believer of that gospel is baptized by the Holy Spirit into the body of Christ <cite className="text-slate-600 not-italic">[I Corinthians 12:13, Ephesians 1:23]</cite>.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>We believe the communion table is the time of reverential contemplating of the finished work of the cross and that there is no set schedule in practice <cite className="text-slate-600 not-italic">[I Corinthians 11:26]</cite>.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>We believe the true believer will live a life pleasing to God <cite className="text-slate-600 not-italic">[Titus 2:1, 12, & 13, Galatians 5:22 & 23]</cite>.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>We believe in the pre-tribulation out calling of the body of Christ <cite className="text-slate-600 not-italic">[I Corinthians 15:51-54, I Thessalonians 4:13-17]</cite>, followed by a seven-year tribulation <cite className="text-slate-600 not-italic">[Daniel 9:27]</cite>, and the second coming of Christ to set up the thousand year reign of Christ <cite className="text-slate-600 not-italic">[Zechariah 14:1-9]</cite>.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>We believe the lost of all the ages will be resurrected and appear before the great white throne and then sent to their eternal doom <cite className="text-slate-600 not-italic">[John 5:28 & 29, Revelation 20:11-15]</cite>.</span>
              </li>
            </ul>
          </section>

          {/* Plan for Heaven */}
          <section
            id="plan-for-heaven"
            className="scroll-mt-24 rounded-3xl border-2 border-amber-200/80 bg-gradient-to-br from-amber-50/90 via-yellow-50/50 to-orange-50/80 p-8 shadow-xl shadow-amber-500/10 md:p-10"
          >
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 flex items-center gap-2">
              <Heart className="h-6 w-6 text-amber-600" />
              Plan for Heaven
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              KJV scripture on sin, grace, the gospel, and salvation by faith.
            </p>
            <div className="mt-6 space-y-8">
              <blockquote className="rounded-2xl border border-amber-200/70 bg-white/90 p-5 shadow-sm">
                <cite className="mb-2 block text-xs font-bold uppercase tracking-wider text-amber-800 not-italic">Romans 3:23-27</cite>
                <p className="text-sm leading-relaxed text-zinc-800">For all have sinned, and come short of the glory of God; Being justified freely by his grace through the redemption that is in Christ Jesus: Whom God hath set forth to be a propitiation through faith in his blood, to declare his righteousness for the remission of sins that are past, through the forbearance of God; To declare, I say, at this time his righteousness: that he might be just, and the justifier of him which believeth in Jesus. Where is boasting then? It is excluded. By what law? of works? Nay: but by the law of faith.</p>
              </blockquote>
              <blockquote className="rounded-2xl border border-amber-200/70 bg-white/90 p-5 shadow-sm">
                <cite className="mb-2 block text-xs font-bold uppercase tracking-wider text-amber-800 not-italic">Romans 6:23</cite>
                <p className="text-sm leading-relaxed text-zinc-800">For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.</p>
              </blockquote>
              <blockquote className="rounded-2xl border border-amber-200/70 bg-white/90 p-5 shadow-sm">
                <cite className="mb-2 block text-xs font-bold uppercase tracking-wider text-amber-800 not-italic">Romans 1:16-19</cite>
                <p className="text-sm leading-relaxed text-zinc-800">For I am not ashamed of the gospel of Christ: for it is the power of God unto salvation to every one that believeth; to the Jew first, and also to the Greek. For therein is the righteousness of God revealed from faith to faith: as it is written, The just shall live by faith. For the wrath of God is revealed from heaven against all ungodliness and unrighteousness of men, who hold the truth in unrighteousness; Because that which may be known of God is manifest in them; for God hath shewed it unto them.</p>
              </blockquote>
              <blockquote className="rounded-2xl border border-amber-200/70 bg-white/90 p-5 shadow-sm">
                <cite className="mb-2 block text-xs font-bold uppercase tracking-wider text-amber-800 not-italic">I Corinthians 15:1-6</cite>
                <p className="text-sm leading-relaxed text-zinc-800">Moreover, brethren, I declare unto you the gospel which I preached unto you, which also ye have received, and wherein ye stand; By which also ye are saved, if ye keep in memory what I preached unto you, unless ye have believed in vain. For I delivered unto you first of all that which I also received, how that Christ died for our sins according to the scriptures; And that he was buried, and that he rose again the third day according to the scriptures: And that he was seen of Cephas, then of the twelve: After that, he was seen of above five hundred brethren at once; of whom the greater part remain unto this present, but some are fallen asleep.</p>
              </blockquote>
              <blockquote className="rounded-2xl border border-amber-200/70 bg-white/90 p-5 shadow-sm">
                <cite className="mb-2 block text-xs font-bold uppercase tracking-wider text-amber-800 not-italic">Romans 5:8-11</cite>
                <p className="text-sm leading-relaxed text-zinc-800">But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us. Much more then, being now justified by his blood, we shall be saved from wrath through him. For if, when we were enemies, we were reconciled to God by the death of his Son, much more, being reconciled, we shall be saved by his life. And not only so, but we also joy in God through our Lord Jesus Christ, by whom we have now received the atonement.</p>
              </blockquote>
              <blockquote className="rounded-2xl border border-amber-200/70 bg-white/90 p-5 shadow-sm">
                <cite className="mb-2 block text-xs font-bold uppercase tracking-wider text-amber-800 not-italic">Romans 4:5</cite>
                <p className="text-sm leading-relaxed text-zinc-800">But to him that worketh not, but believeth on him that justifieth the ungodly, his faith is counted for righteousness.</p>
              </blockquote>
              <blockquote className="rounded-2xl border border-amber-200/70 bg-white/90 p-5 shadow-sm">
                <cite className="mb-2 block text-xs font-bold uppercase tracking-wider text-amber-800 not-italic">Ephesians 1:13-14</cite>
                <p className="text-sm leading-relaxed text-zinc-800">In whom ye also trusted, after that ye heard the word of truth, the gospel of your salvation: in whom also after that ye believed, ye were sealed with that holy Spirit of promise, Which is the earnest of our inheritance until the redemption of the purchased possession, unto the praise of his glory.</p>
              </blockquote>
              <blockquote className="rounded-2xl border border-amber-200/70 bg-white/90 p-5 shadow-sm">
                <cite className="mb-2 block text-xs font-bold uppercase tracking-wider text-amber-800 not-italic">I Thessalonians 4:13-18</cite>
                <p className="text-sm leading-relaxed text-zinc-800">But I would not have you to be ignorant, brethren, concerning them which are asleep, that ye sorrow not, even as others which have no hope. For if we believe that Jesus died and rose again, even so them also which sleep in Jesus will God bring with him. For this we say unto you by the word of the Lord, that we which are alive and remain unto the coming of the Lord shall not prevent them which are asleep. For the Lord himself shall descend from heaven with a shout, with the voice of the archangel, and with the trump of God: and the dead in Christ shall rise first: Then we which are alive and remain shall be caught up together with them in the clouds, to meet the Lord in the air: and so shall we ever be with the Lord. Wherefore comfort one another with these words.</p>
              </blockquote>
              <blockquote className="rounded-2xl border border-amber-200/70 bg-white/90 p-5 shadow-sm">
                <cite className="mb-2 block text-xs font-bold uppercase tracking-wider text-amber-800 not-italic">Romans 10:8-13</cite>
                <p className="text-sm leading-relaxed text-zinc-800">But what saith it? The word is nigh thee, even in thy mouth, and in thy heart: that is, the word of faith, which we preach; That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved. For with the heart man believeth unto righteousness; and with the mouth confession is made unto salvation. For the scripture saith, Whosoever believeth on him shall not be ashamed. For there is no difference between the Jew and the Greek: for the same Lord over all is rich unto all that call upon him. For whosoever shall call upon the name of the Lord shall be saved.</p>
              </blockquote>
              <blockquote className="rounded-2xl border border-amber-200/70 bg-white/90 p-5 shadow-sm">
                <cite className="mb-2 block text-xs font-bold uppercase tracking-wider text-amber-800 not-italic">Revelation 22:21</cite>
                <p className="text-sm leading-relaxed text-zinc-800">The grace of our Lord Jesus Christ be with you all. Amen.</p>
              </blockquote>
            </div>
          </section>

          {/* Features */}
          <section
            id="features"
            className="scroll-mt-24 rounded-3xl border border-amber-200/60 bg-gradient-to-br from-amber-50/80 to-orange-50/80 p-8 shadow-xl shadow-amber-500/10 md:p-10"
          >
            <h2 className="text-xl font-bold tracking-tight text-zinc-900">
              기능 · Features
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              주제별 말씀 정리와 대상·상황에 맞는 AI 프롬프트 생성.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border-2 border-amber-200/80 bg-white p-5 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-2 hover:ring-amber-300/50">
                <div className="mb-2 inline-flex rounded-lg bg-amber-100 p-2">
                  <BookOpen className="h-5 w-5 text-amber-700" />
                </div>
                <div className="font-semibold text-amber-900">
                  Topic-based Study
                </div>
                <p className="mt-2 text-sm text-amber-900/80">
                  생명과 선택, 좁은 문, 영생과 믿음, 교회는 건물이 아님, 선악과,
                  성찬식, 기도, 주의 날, 하나님의 약속 등 주제별로 말씀을
                  정리합니다.
                </p>
              </div>
              <div className="rounded-2xl border-2 border-violet-200/80 bg-white p-5 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-2 hover:ring-violet-300/50">
                <div className="mb-2 inline-flex rounded-lg bg-violet-100 p-2">
                  <Layers className="h-5 w-5 text-violet-700" />
                </div>
                <div className="font-semibold text-violet-900">
                  KJV + 흠정역
                </div>
                <p className="mt-2 text-sm text-violet-900/80">
                  각 구절을 KJV와 흠정역으로 함께 표시해 원문과 번역을 한 번에
                  비교할 수 있습니다.
                </p>
              </div>
              <div className="rounded-2xl border-2 border-cyan-200/80 bg-white p-5 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-2 hover:ring-cyan-300/50">
                <div className="mb-2 inline-flex rounded-lg bg-cyan-100 p-2">
                  <Users className="h-5 w-5 text-cyan-700" />
                </div>
                <div className="font-semibold text-cyan-900">
                  Audience-aware Prompts
                </div>
                <p className="mt-2 text-sm text-cyan-900/80">
                  불신자·새신자·성도, 전도·의심·고난·제자훈련 등에 따라 AI
                  프롬프트가 자동으로 달라집니다.
                </p>
              </div>
            </div>
          </section>

          {/* Words of Truth — 24 Q&A */}
          <section
            id="words-of-truth"
            className="scroll-mt-24 rounded-3xl border-2 border-amber-200/80 bg-gradient-to-br from-amber-50 via-orange-50/60 to-yellow-50/80 p-8 shadow-xl shadow-amber-500/15 md:p-10"
          >
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 flex items-center gap-2">
              <MessageCircle className="h-6 w-6 text-amber-600" />
              Words of Truth · 24 Q&A
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              KJV 성경 교재 형식의 24개 Q&A — 성경 영감, 하나님의 속성, 믿음, 구원, 기도, 구원 확신 등. 대상·상황·지식 수준에 맞는 AI 프롬프트 생성.
            </p>
            <Link
              href="/words-of-truth"
              className="mt-6 inline-flex items-center gap-2 rounded-2xl border-2 border-amber-300/80 bg-white px-5 py-3 text-sm font-semibold text-amber-800 shadow-lg transition-all hover:scale-[1.02] hover:border-amber-400 hover:bg-amber-50 hover:shadow-xl"
            >
              <MessageCircle className="h-5 w-5" />
              24개 주제 보기
              <ChevronRight className="h-4 w-4" />
            </Link>
          </section>

          {/* 4-Week Curriculum */}
          <section
            id="curriculum"
            className="scroll-mt-24 rounded-3xl border-2 border-violet-200/80 bg-gradient-to-br from-violet-50 via-purple-50/60 to-fuchsia-50/80 p-8 shadow-xl shadow-violet-500/15 md:p-10"
          >
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 flex items-center gap-2">
              <BookMarked className="h-6 w-6 text-violet-600" />
              4-Week Curriculum · Law vs Grace
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              율법과 은혜, 왕국 복음과 은혜 복음, 바울의 13서신을 바르게 나누는 4주 KJV 성경공부. 40구절(KJV+흠정역), 4세트 퀴즈, 프로그램 소개·홍보문.
            </p>
            <Link
              href="/curriculum"
              className="mt-6 inline-flex items-center gap-2 rounded-2xl border-2 border-violet-300/80 bg-white px-5 py-3 text-sm font-semibold text-violet-800 shadow-lg transition-all hover:scale-[1.02] hover:border-violet-400 hover:bg-violet-50 hover:shadow-xl"
            >
              <BookMarked className="h-5 w-5" />
              커리큘럼 보기
              <ChevronRight className="h-4 w-4" />
            </Link>
          </section>

          {/* Timelines */}
          <section
            id="timelines"
            className="scroll-mt-24 rounded-3xl border-2 border-sky-200/80 bg-gradient-to-br from-sky-50 via-cyan-50/60 to-teal-50/80 p-8 shadow-xl shadow-sky-500/15 md:p-10"
          >
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 flex items-center gap-2">
              <CalendarDays className="h-6 w-6 text-sky-600" />
              Study Timelines
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Acts, Tribulation, Old Testament, Biblical (Church Age) — 날짜·사건·성경 구절 참조가 포함된 타임라인.
            </p>
            <Link
              href="/timelines"
              className="mt-6 inline-flex items-center gap-2 rounded-2xl border-2 border-sky-300/80 bg-white px-5 py-3 text-sm font-semibold text-sky-800 shadow-lg transition-all hover:scale-[1.02] hover:border-sky-400 hover:bg-sky-50 hover:shadow-xl"
            >
              <CalendarDays className="h-5 w-5" />
              타임라인 보기
              <ChevronRight className="h-4 w-4" />
            </Link>
          </section>

          {/* Functions (visual summary) */}
          <section
            id="functions"
            className="scroll-mt-24 rounded-3xl border-2 border-rose-200/80 bg-gradient-to-br from-rose-50/80 to-pink-50/80 p-8 shadow-xl shadow-rose-500/10 md:p-10"
          >
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 flex items-center gap-2">
              <Zap className="h-6 w-6 text-rose-600" />
              주요 기능 · Functions
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              주제 선택 → 대상/상황 설정 → 프롬프트 복사 → AI에 붙여넣기.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "주제별 말씀 (35+ 주제)",
                "KJV + 흠정역",
                "대상 선택 (불신자/새신자/성도)",
                "상황 선택 (전도·의심·고난·제자훈련·일반)",
                "성경 지식 수준",
                "AI 프롬프트 자동 생성",
                "복사 후 ChatGPT·Claude 활용",
                "API 키 불필요",
              ].map((item, i) => (
                <span
                  key={item}
                  className="rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm ring-1 ring-rose-200/60"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          {/* Live Tool */}
          <section id="tool" className="scroll-mt-24 space-y-6">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-zinc-900">
                실시간 도구 · Live Tool
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                주제를 선택하고 대상/상황을 설정하면 AI용 프롬프트가 생성됩니다.
              </p>
            </div>

            <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
              <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-lg">
                <h3 className="text-base font-semibold text-zinc-900">
                  주제 선택
                </h3>
                <div className="flex-1 space-y-2 overflow-y-auto pr-1 max-h-[420px]">
                  {topics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopicId(topic.id)}
                      className={`w-full rounded-xl border px-3 py-2.5 text-left transition-all ${
                        topic.id === currentTopic?.id
                          ? "border-violet-500 bg-violet-600 text-white shadow-md"
                          : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-violet-300 hover:bg-violet-50"
                      }`}
                    >
                      <div className="text-[11px] font-medium uppercase tracking-wide opacity-90">
                        {topic.category}
                      </div>
                      <div className="text-sm font-semibold">{topic.title}</div>
                      <div className="mt-1 line-clamp-2 text-xs opacity-85">
                        {topic.promptKo}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-lg">
                  <h3 className="text-sm font-semibold text-zinc-900">
                    대상 / 상황 설정
                  </h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-zinc-500">
                        대상
                      </label>
                      <select
                        value={audienceLevel}
                        onChange={(e) =>
                          setAudienceLevel(e.target.value as AudienceLevel)
                        }
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      >
                        <option value="nonBeliever">불신자</option>
                        <option value="newBeliever">새신자</option>
                        <option value="matureBeliever">성숙한 성도</option>
                        <option value="churchSchoolTeacher">교회학교교사</option>
                        <option value="seminaryStudent">신학생</option>
                        <option value="theologian">신학자</option>
                        <option value="pastor">목회자</option>
                        <option value="otherReligiousLeader">기타종교지도자</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-zinc-500">
                        상황
                      </label>
                      <select
                        value={situation}
                        onChange={(e) =>
                          setSituation(e.target.value as Situation)
                        }
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      >
                        <option value="general">일반</option>
                        <option value="evangelism">전도</option>
                        <option value="doubt">의심</option>
                        <option value="suffering">고난</option>
                        <option value="discipleship">제자훈련</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-zinc-500">
                        성경 지식
                      </label>
                      <select
                        value={knowledgeLevel}
                        onChange={(e) =>
                          setKnowledgeLevel(e.target.value as KnowledgeLevel)
                        }
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      >
                        <option value="low">거의 모름</option>
                        <option value="medium">어느 정도</option>
                        <option value="high">깊이 앎</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-lg">
                    <h3 className="text-sm font-semibold text-zinc-900">
                      선택된 주제의 말씀 (KJV &amp; 흠정역)
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">
                      {currentTopic?.promptKo}
                    </p>
                    <div className="mt-3 space-y-3 max-h-[280px] overflow-y-auto pr-1">
                      {currentTopic?.verses.map((verse) => (
                        <div
                          key={verse.id}
                          className="rounded-xl border border-zinc-100 bg-zinc-50/80 px-3 py-2 text-xs"
                        >
                          <div className="font-semibold text-zinc-700">
                            {verse.reference}
                          </div>
                          <div className="mt-1 text-zinc-900">
                            <span className="font-medium text-zinc-600">
                              KJV:
                            </span>{" "}
                            {verse.kjv}
                          </div>
                          <div className="mt-1 text-zinc-900">
                            <span className="font-medium text-zinc-600">
                              흠정역:
                            </span>{" "}
                            {verse.korean}
                          </div>
                        </div>
                      ))}
                    </div>
                    {currentTopic?.sayings && currentTopic.sayings.length > 0 && (
                      <div className="mt-3 rounded-xl border border-violet-100 bg-violet-50/60 px-3 py-2">
                        <div className="text-[10px] font-bold uppercase tracking-wide text-violet-600">
                          한글 요약 문장 ({currentTopic.sayings.length}개)
                        </div>
                        <ul className="mt-1 max-h-[120px] overflow-y-auto space-y-0.5 text-xs text-zinc-800">
                          {currentTopic.sayings.slice(0, 8).map((s, i) => (
                            <li key={i} className="list-disc list-inside line-clamp-2">
                              {s}
                            </li>
                          ))}
                          {currentTopic.sayings.length > 8 && (
                            <li className="text-zinc-500">
                              … 외 {currentTopic.sayings.length - 8}개 (프롬프트에 모두 포함)
                            </li>
                          )}
                        </ul>
                      </div>
                    )}
                    {currentTopic?.discussionQuestions && currentTopic.discussionQuestions.length > 0 && (
                      <div className="mt-2 rounded-xl border border-amber-100 bg-amber-50/60 px-3 py-2">
                        <div className="text-[10px] font-bold uppercase tracking-wide text-amber-700">
                          대화·전도 질문 ({currentTopic.discussionQuestions.length}개)
                        </div>
                        <ul className="mt-1 max-h-[100px] overflow-y-auto space-y-0.5 text-xs text-zinc-800">
                          {currentTopic.discussionQuestions.slice(0, 5).map((q, i) => (
                            <li key={i} className="list-disc list-inside line-clamp-1">
                              {q}
                            </li>
                          ))}
                          {currentTopic.discussionQuestions.length > 5 && (
                            <li className="text-zinc-500">
                              … 외 {currentTopic.discussionQuestions.length - 5}개 (프롬프트에 모두 포함)
                            </li>
                          )}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-4 shadow-lg">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-zinc-900">
                        AI 프롬프트 제안
                      </h3>
                      <button
                        type="button"
                        onClick={copyPrompt}
                        className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                          copyFeedback
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-violet-100 text-violet-800 hover:bg-violet-200"
                        }`}
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copyFeedback ? "복사됨" : "복사"}
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-zinc-500">
                      복사 후 ChatGPT·Claude 등에 붙여넣으세요.
                    </p>
                    <textarea
                      id="generated-prompt"
                      className="mt-3 min-h-[240px] flex-1 resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs leading-relaxed text-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      value={generatedPrompt}
                      readOnly
                    />
                    <p className="mt-2 text-[11px] text-zinc-500">
                      * 이 도구는 API를 호출하지 않습니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Topics preview */}
          <section
            id="topics"
            className="scroll-mt-24 rounded-3xl border border-indigo-200/60 bg-gradient-to-br from-indigo-50/80 to-violet-50/80 p-8 shadow-xl shadow-indigo-500/10 md:p-10"
          >
            <h2 className="text-xl font-bold tracking-tight text-zinc-900">
              토픽 미리보기 · Topics
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              포함된 주제들. 카드 클릭 시 위 실시간 도구에서 해당 주제가
              선택됩니다.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {topics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => {
                    setSelectedTopicId(topic.id);
                    scrollTo("tool");
                  }}
                  className="rounded-2xl border border-indigo-200/80 bg-white p-4 text-left shadow-md transition hover:border-indigo-400 hover:shadow-lg"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
                    {topic.category}
                  </div>
                  <div className="mt-1 font-semibold text-zinc-900">
                    {topic.title}
                  </div>
                  <div className="mt-2 line-clamp-3 text-xs text-zinc-600">
                    {topic.promptKo}
                  </div>
                  <div className="mt-3 text-[10px] text-zinc-500">
                    구절 {topic.verses.length}개
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* How to use */}
          <section
            id="how-to-use"
            className="scroll-mt-24 rounded-3xl border border-sky-200/60 bg-gradient-to-br from-sky-50/80 to-cyan-50/80 p-8 shadow-xl shadow-sky-500/10 md:p-10"
          >
            <h2 className="text-xl font-bold tracking-tight text-zinc-900">
              사용법 · How To Use
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              왼쪽 메뉴로 섹션을 이동하며 단계별로 따라 하세요.
            </p>
            <ol className="mt-6 space-y-3 pl-4 text-sm text-zinc-700">
              {[
                "왼쪽 사이드바에서 섹션을 눌러 해당 위치로 스크롤합니다.",
                "「실시간 도구」 섹션으로 이동합니다.",
                "주제를 선택하고, 대상·상황·성경 지식 수준을 설정합니다.",
                "생성된 프롬프트를 복사해 ChatGPT/Claude 등 AI 도구에 붙여넣습니다.",
                "설명·기도문·적용을 요청하고, 전도/설교/성경공부/블로그에 활용합니다.",
              ].map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-200/80 text-xs font-bold text-sky-900">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      {/* Bottom-right: GitHub link — easy navigation */}
      <a
        href="https://github.com/henrynkoh/kjv-words-1"
        target="_blank"
        rel="noopener noreferrer"
        title="Open repository on GitHub (easy navigation)"
        className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-zinc-900/25 ring-2 ring-white/20 transition-all duration-200 hover:scale-105 hover:bg-zinc-800 hover:shadow-2xl hover:ring-violet-400/40 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
        aria-label="View on GitHub"
      >
        <Github className="h-5 w-5" />
        <span>View on GitHub</span>
      </a>
    </div>
  );
}
