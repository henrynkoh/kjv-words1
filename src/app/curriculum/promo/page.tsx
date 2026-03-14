import Link from "next/link";
import { snsCopy, emailCopy, bloggerPitch, bloggersList } from "@/data/curriculum-promo";
import { ChevronLeft, Share2, Mail, Users, ExternalLink } from "lucide-react";

export const metadata = {
  title: "Promotion & Outreach | Seattle KJV Bible Study",
  description:
    "SNS, email, newsletter, and blogger outreach copy for promoting the 4-week Law vs Grace curriculum, especially in Seattle WA.",
};

export default function PromoPage() {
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
        Promotion & Outreach
      </h1>
      <p className="mt-2 text-zinc-600">
        Copy for SNS, email, newsletter, and blogger outreach (Seattle WA and
        related communities).
      </p>

      <section className="mt-10 space-y-8">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
            <Share2 className="h-5 w-5 text-violet-600" />
            Social Media (YouTube Shorts, Twitter/X, TikTok, Facebook, LinkedIn)
          </h2>
          <div className="mt-4 space-y-6">
            <div>
              <h3 className="text-sm font-medium text-zinc-600">YouTube Shorts / TikTok script</h3>
              <p className="mt-1 text-sm text-zinc-800">{snsCopy.youtubeShorts.script}</p>
              <p className="mt-2 text-xs text-zinc-500">{snsCopy.youtubeShorts.hashtags}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-zinc-600">Twitter/X</h3>
              <p className="mt-1 text-sm text-zinc-800">{snsCopy.twitter.main}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-zinc-600">Facebook</h3>
              <p className="mt-1 whitespace-pre-line text-sm text-zinc-800">{snsCopy.facebook.body}</p>
              <p className="mt-2 text-xs text-zinc-500">{snsCopy.facebook.hashtags}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-zinc-600">LinkedIn</h3>
              <p className="mt-1 whitespace-pre-line text-sm text-zinc-800">{snsCopy.linkedin.body}</p>
              <p className="mt-2 text-xs text-zinc-500">{snsCopy.linkedin.hashtags}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
            <Mail className="h-5 w-5 text-emerald-600" />
            Email & Newsletter
          </h2>
          <p className="mt-2 text-sm font-medium text-zinc-600">Subject line options:</p>
          <ul className="mt-1 list-inside list-disc text-sm text-zinc-700">
            {emailCopy.subjectLines.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="mt-4 whitespace-pre-line text-sm text-zinc-800">{emailCopy.body}</p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
            <Users className="h-5 w-5 text-amber-600" />
            Blogger / Community Outreach (Seattle)
          </h2>
          <p className="mt-2 text-sm font-medium text-zinc-600">Subject line options:</p>
          <ul className="mt-1 list-inside list-disc text-sm text-zinc-700">
            {bloggerPitch.subjectLines.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="mt-4 whitespace-pre-line text-sm text-zinc-800">{bloggerPitch.body}</p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
            <ExternalLink className="h-5 w-5 text-rose-600" />
            Top 10 Influential KJV / Right Division Resources
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Bloggers, ministries, and hubs (for research and Seattle meetup promotion).
          </p>
          <ul className="mt-4 space-y-4">
            {bloggersList.map((b, i) => (
              <li key={i} className="border-b border-zinc-100 pb-4 last:border-0">
                <div className="font-semibold text-zinc-900">{b.name}</div>
                <p className="mt-1 text-sm text-zinc-700">{b.activities}</p>
                <p className="mt-1 text-sm text-violet-700">{b.website}</p>
                {b.note && (
                  <p className="mt-1 text-xs text-zinc-500">{b.note}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
