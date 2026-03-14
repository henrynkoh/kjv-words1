import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { BookOpen, BookMarked, CalendarDays, MessageCircle } from "lucide-react";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KJV Words of Truth | Faith & AI Study Tool",
  description:
    "KJV 말씀과 흠정역 말씀을 바르게 나누어, 사람과 상황과 지식 수준에 맞게 진리를 전하도록 돕는 Next.js 도구입니다.",
  keywords: ["KJV", "Bible", "AI", "rightly dividing", "2 Timothy 2:15"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const year = new Date().getFullYear();

  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-50 text-zinc-950 scroll-smooth`}
      >
        <div className="flex min-h-screen flex-col">
          <header className="border-b border-zinc-200 bg-white/80 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
              <Link href="/" className="flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-white">
                  <BookOpen className="h-5 w-5" />
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold tracking-tight">
                    KJV Words of Truth
                  </span>
                  <span className="text-xs text-zinc-500">
                    Rightly dividing the word of truth (2 Tim 2:15)
                  </span>
                </div>
              </Link>
              <div className="flex items-center gap-2">
              <Link
                href="/words-of-truth"
                className="flex items-center gap-2 rounded-full bg-amber-100 px-3 py-2 text-sm font-medium text-amber-800 transition hover:bg-amber-200 sm:px-4"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="hidden sm:inline">Words of Truth</span>
              </Link>
              <Link
                href="/timelines"
                className="flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-200 sm:px-4"
              >
                <CalendarDays className="h-4 w-4" />
                <span className="hidden sm:inline">Timelines</span>
              </Link>
              <Link
                href="/curriculum"
                className="flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-800 transition hover:bg-violet-200"
              >
                <BookMarked className="h-4 w-4" />
                <span className="hidden sm:inline">4-Week Curriculum</span>
                <span className="sm:hidden">Curriculum</span>
              </Link>
            </div>
            </div>
          </header>

          <main className="flex-1 w-full min-h-0">
            {children}
          </main>

          <footer className="border-t border-zinc-200 bg-white/80 backdrop-blur">
            <div className="mx-auto max-w-5xl px-4 py-4 text-xs text-zinc-500 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <span>
                  &copy; {year} KJV Words of Truth. Built with faith &amp; AI.
                </span>
                <span className="flex flex-wrap gap-x-4 gap-y-1">
                  <span>흠정역 KJV 성경 중심</span>
                  <span>바르게 나누어 공부하는 도구</span>
                </span>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

