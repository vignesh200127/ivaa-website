import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog | IVAA Early Years",
  description:
    "Tips, stories and news from IVAA Early Years for curious parents in Hongasandra, Bengaluru.",
};

/* ═════════ 1. DATA (sample content – replace with your real posts) ═════════ */
type CategorySlug =
  | "parenting-tips"
  | "learning-through-play"
  | "school-readiness"
  | "daycare"
  | "campus-news";

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: CategorySlug;
  date: string; // ISO yyyy-mm-dd
  readTime: number; // minutes
  author: string;
  cover: string;
  featured?: boolean;
  popular?: boolean;
  body: string[];
};

const categories: Record<CategorySlug, { name: string; bg: string; tape: string }> = {
  "parenting-tips": { name: "Parenting tips", bg: "bg-[#fff0cc]", tape: "bg-[#ffe58f]/90" },
  "learning-through-play": {
    name: "Learning through play",
    bg: "bg-[#fbe4dc]",
    tape: "bg-[#f9cdbd]/90",
  },
  "school-readiness": { name: "School readiness", bg: "bg-[#dcecee]", tape: "bg-[#c7e6e3]/90" },
  daycare: { name: "Daycare", bg: "bg-[#e3eed2]", tape: "bg-[#d3e5b3]/90" },
  "campus-news": { name: "Campus news", bg: "bg-[#dcecee]", tape: "bg-[#c7e6e3]/90" },
};

const posts: Post[] = [
  {
    slug: "your-childs-first-week-at-school",
    title: "A gentle guide to your child’s first week at school",
    excerpt:
      "What to pack, what to say at drop-off and how to turn nervous mornings into happy ones.",
    category: "parenting-tips",
    date: "2026-12-20",
    readTime: 6,
    author: "IVAA Team",
    cover: "/images/home/day-welcome.webp",
    featured: true,
    body: [
      "The first week is a big step for little ones and for parents too. A calm, predictable routine helps children feel safe.",
      "Keep goodbyes short and warm. Children read our feelings, so a smile and a clear “I’ll be back after snack time” goes a long way.",
      "Talk about school at home using stories and play. Familiar words and songs make the classroom feel like a friendly place.",
    ],
  },
  {
    slug: "how-to-help-your-child-settle-into-playgroup",
    title: "How to help your child settle into playgroup",
    excerpt:
      "Simple routines and gentle goodbyes that make the first weeks easier for everyone.",
    category: "parenting-tips",
    date: "2026-12-18",
    readTime: 5,
    author: "IVAA Team",
    cover: "/images/home/playgroup.webp",
    body: [
      "Settling in takes time, and every child has their own pace. Small, consistent routines build trust.",
      "Let your child bring a familiar comfort item and share a short goodbye ritual, like a high-five or a wave at the window.",
    ],
  },
  {
    slug: "rhymes-and-songs-are-the-best-phonics-lesson",
    title: "Why rhymes and songs are the best phonics lesson",
    excerpt:
      "Sounds, rhythm and repetition: how music quietly builds early reading skills.",
    category: "learning-through-play",
    date: "2026-12-12",
    readTime: 4,
    author: "IVAA Team",
    cover: "/images/home/day-story.webp",
    popular: true,
    body: [
      "Before children read letters, they listen to sounds. Rhymes and songs train the ear to hear how words are built.",
      "Clapping syllables, repeating chants and singing together make phonics feel like play rather than practice.",
    ],
  },
  {
    slug: "what-ready-for-big-school-really-means",
    title: "What “ready for big school” really means",
    excerpt:
      "It is less about worksheets and more about confidence, independence and curiosity.",
    category: "school-readiness",
    date: "2026-12-06",
    readTime: 6,
    author: "IVAA Team",
    cover: "/images/home/senior-kg.webp",
    popular: true,
    body: [
      "School readiness is a whole-child picture: communication, movement, social skills and the confidence to try new things.",
      "Children who can ask for help, take turns and look after their belongings are well prepared for what comes next.",
    ],
  },
  {
    slug: "five-screen-free-weekend-activities",
    title: "Five screen-free weekend activities for toddlers",
    excerpt: "Easy ideas using things you already have at home.",
    category: "parenting-tips",
    date: "2026-12-01",
    readTime: 3,
    author: "IVAA Team",
    cover: "/images/home/day-art.webp",
    popular: true,
    body: [
      "You do not need special toys for a great weekend. Kitchen items, cushions and a little imagination go a long way.",
      "Try a sensory tray, a cushion obstacle course, a story walk, a water-painting wall and a cardboard-box house.",
    ],
  },
  {
    slug: "making-after-school-hours-feel-like-a-second-home",
    title: "Making after-school hours feel like a second home",
    excerpt:
      "Homework help, free play and nutritious snacks: what a good routine looks like.",
    category: "daycare",
    date: "2026-11-24",
    readTime: 4,
    author: "IVAA Team",
    cover: "/images/home/day-outdoor.webp",
    body: [
      "After a busy school day, children need rest, play and a caring adult nearby.",
      "A good daycare routine balances quiet time, creative activities and fresh air, with space for homework when needed.",
    ],
  },
  {
    slug: "childrens-day-celebration-in-pictures",
    title: "Our Children’s Day celebration in pictures",
    excerpt: "Songs, costumes and a lot of laughter on campus.",
    category: "campus-news",
    date: "2026-11-14",
    readTime: 2,
    author: "IVAA Team",
    cover: "/images/home/campus-activities.webp",
    body: [
      "Our little ones celebrated Children’s Day with songs, dress-up and games across the campus.",
      "Thank you to all the families who joined us. Here are a few of our favourite moments.",
    ],
  },
];

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

/* ═════════ 2. CARD (4 playful styles: polaroid · arch · sticker · circle) ═════════ */
function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  const v = index % 4;
  const cat = categories[post.category];

  const shell = [
    "bg-white p-3 pb-6 shadow-[0_18px_40px_-22px_rgba(24,61,44,0.45)] lg:odd:-rotate-1 lg:even:rotate-1 rounded-md",
    `${cat.bg} p-4 rounded-[2rem]`,
    `${cat.bg} p-4 rounded-[2rem] rounded-tr-[4.5rem]`,
    "border-2 border-dashed border-[#226A3B]/25 bg-white p-5 rounded-[2rem]",
  ][v];

  const img = [
    "aspect-square rounded-sm",
    "aspect-[4/4.2] rounded-t-[10rem] rounded-b-2xl",
    "aspect-[16/11] rounded-2xl rounded-tr-[3.5rem]",
    "mx-auto aspect-square w-[85%] rounded-full ring-4 ring-[#F9BA00]/70",
  ][v];

  return (
    <article className="h-full">
      <Link
        href={`/blog/${post.slug}`}
        className={`group relative flex h-full flex-col transition-all duration-300 hover:-translate-y-2 hover:rotate-0 motion-reduce:transition-none motion-reduce:hover:transform-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#226A3B] ${shell}`}
      >
        {v === 0 && (
          <span
            aria-hidden="true"
            className={`absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-3 rounded-sm ${cat.tape}`}
          />
        )}

        {v === 2 && (
          <span
            aria-hidden="true"
            className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-[#F9BA00]/45"
          />
        )}

        <div className="relative">
          <div className={`relative overflow-hidden ${img}`}>
            <Image
              src={post.cover}
              alt=""
              fill
              sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 92vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none"
            />
          </div>
          <span
            aria-label={`${post.readTime} minute read`}
            className="absolute -right-2 -top-3 z-10 grid h-16 w-16 rotate-12 place-items-center rounded-full bg-[#F9BA00] text-center leading-none text-[#226A3B] shadow-md transition-transform duration-300 group-hover:rotate-[24deg] motion-reduce:transition-none"
          >
            <span>
              <span className="block text-xl font-extrabold">{post.readTime}</span>
              <span className="block text-[10px] font-bold uppercase">min read</span>
            </span>
          </span>
        </div>

        <div className={`flex flex-1 flex-col px-2 pt-5 ${v === 3 ? "text-center" : ""}`}>
          <span
            className={`inline-block -rotate-2 self-start rounded-full px-3 py-1 text-xs font-bold text-[#226A3B] ${cat.tape} ${
              v === 3 ? "self-center" : ""
            }`}
          >
            {cat.name}
          </span>
          <h3 className="mt-3 text-2xl font-extrabold leading-tight">{post.title}</h3>
          <p className="mt-2 text-base leading-relaxed text-[#3D4540]">{post.excerpt}</p>

          <div
            className={`mt-auto flex items-center pt-5 ${v === 3 ? "justify-center gap-4" : "justify-between"}`}
          >
            <span className="text-sm text-[#626B63]">
              {formatDate(post.date)} · {post.author}
            </span>
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#226A3B] text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-45 motion-reduce:transition-none"
            >
              →
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

/* ═════════ 3. PAGE CONTENT (wrapped in Suspense for searchParams) ═════════ */
type Props = { searchParams: Promise<{ category?: string; q?: string }> };

async function BlogContent({ searchParams }: Props) {
  const { category, q } = await searchParams;
  const query = (q ?? "").trim().toLowerCase();
  const activeCat = category && category in categories ? (category as CategorySlug) : undefined;

  const filtered = posts.filter(
    (p) =>
      (!activeCat || p.category === activeCat) &&
      (!query || `${p.title} ${p.excerpt}`.toLowerCase().includes(query))
  );
  const isFiltering = Boolean(activeCat || query);
  const featured = !isFiltering ? posts.find((p) => p.featured) : undefined;
  const grid = filtered.filter((p) => p.slug !== featured?.slug);
  const popular = posts.filter((p) => p.popular).slice(0, 3);

  const chip = (active: boolean) =>
    `inline-block rounded-full border px-5 py-2.5 text-sm font-bold transition-colors sm:text-base ${
      active
        ? "border-[#226A3B] bg-[#226A3B] text-white"
        : "border-[#226A3B]/15 bg-white text-[#226A3B] hover:bg-[#edf3e7]"
    }`;

  return (
    <>
      {/* ───── Hero ───── */}
      <section className="relative overflow-hidden bg-[#fde7d3]">
        <span
          aria-hidden="true"
          className="absolute left-[5%] top-10 h-16 w-16 rounded-full bg-[#ffe58f] sm:h-24 sm:w-24"
        />
        <span
          aria-hidden="true"
          className="absolute right-[7%] top-14 h-12 w-12 rotate-[18deg] rounded-2xl bg-[#f9cdbd] sm:h-16 sm:w-16"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-10 left-[12%] h-10 w-10 rounded-full bg-[#c7e6e3] sm:h-14 sm:w-14"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-8 right-[13%] h-14 w-14 rounded-[50%_50%_50%_0] bg-[#d3e5b3] sm:h-20 sm:w-20"
        />

        <div className="relative mx-auto grid max-w-7xl items-end gap-8 px-4 pt-8 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10 lg:px-8">
          <div className="pb-6 text-center lg:pb-16 lg:text-left">
            <nav aria-label="Breadcrumb" className="text-sm text-[#3D4540] sm:text-base">
              <Link href="/" className="underline underline-offset-4">
                Home
              </Link>{" "}
              / <span className="font-bold text-[#226A3B]">Blog</span>
            </nav>
            <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-[#226A3B]">
              The IVAA blog
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,7vw,4.75rem)] font-extrabold leading-[1.04] tracking-tight">
              <span className="hl-2">Little stories,</span>{" "}
              <span className="hl">big ideas.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-md text-lg text-[#3D4540] lg:mx-0">
              Tips, stories and news from IVAA Early Years for curious parents.
            </p>

            <form
              action="/blog"
              method="get"
              role="search"
              className="mx-auto mt-8 flex max-w-lg items-center rounded-full bg-white p-2 pl-4 shadow-[0_14px_34px_rgba(24,61,44,0.12)] sm:pl-6 lg:mx-0"
            >
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <input
                id="blog-search"
                name="q"
                defaultValue={q}
                placeholder="Search articles…"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#3D4540] outline-none placeholder:text-[#626B63] sm:text-base"
              />
              <button
                type="submit"
                className="rounded-full bg-[#226A3B] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#19522d] sm:px-6 sm:py-3 sm:text-base"
              >
                Search
              </button>
            </form>
          </div>

          <div className="relative mx-auto w-full max-w-xl self-end lg:max-w-none">
            <Image
              src="/images/banners/blog-banner.webp"
              alt="Five smiling children sitting together on a wooden bench"
              width={1200}
              height={800}
              priority
              sizes="(min-width: 1024px) 620px, 95vw"
              className="h-auto w-full object-contain object-bottom"
            />
          </div>
        </div>
      </section>

      <div className="bg-[#fffdf7]">
        {/* ───── Filter chips ───── */}
        <nav
          aria-label="Blog topics"
          className="mx-auto flex max-w-7xl flex-wrap justify-center gap-2.5 px-4 pt-10 sm:px-6 lg:px-8"
        >
          <Link href="/blog" className={chip(!activeCat)}>
            All
          </Link>
          {(Object.keys(categories) as CategorySlug[]).map((slug) => (
            <Link key={slug} href={`/blog?category=${slug}`} className={chip(activeCat === slug)}>
              {categories[slug].name}
            </Link>
          ))}
        </nav>

        {/* ───── Featured ───── */}
        {featured && (
          <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
            <Link
              href={`/blog/${featured.slug}`}
              className="theme-dark group grid overflow-hidden rounded-[2rem] bg-[#1d4a35] text-white md:grid-cols-[1.15fr_1fr] md:rounded-[2.25rem]"
            >
              <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[26rem]">
                <Image
                  src={featured.cover}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 768px) 640px, 92vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-5 top-5 -rotate-3 rounded-full bg-[#F9BA00] px-4 py-2 text-sm font-extrabold text-[#226A3B]"
                >
                  ★ Featured
                </span>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <span className="self-start rounded-full bg-[#ffe58f] px-3 py-1 text-xs font-bold text-[#226A3B]">
                  {categories[featured.category].name}
                </span>
                <h2 className="mt-4 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1]">
                  {featured.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#E8EEE9] sm:text-lg">
                  {featured.excerpt}
                </p>
                <p className="mt-5 text-sm text-[#cfe0d6]">
                  {formatDate(featured.date)} · {featured.readTime} min read · {featured.author}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-[#F9BA00] px-6 py-3 font-bold text-[#226A3B] transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                  Read the article <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </section>
        )}

        {/* ───── Grid + sidebar ───── */}
        <section
          data-no-scroll
          className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[2.2fr_1fr] lg:gap-12 lg:px-8"
        >
          <div>
            {isFiltering && (
              <p className="mb-6 text-base text-[#3D4540]">
                {filtered.length} {filtered.length === 1 ? "article" : "articles"}
                {activeCat && (
                  <>
                    {" "}
                    in <b>{categories[activeCat].name}</b>
                  </>
                )}
                {query && (
                  <>
                    {" "}
                    for “<b>{q}</b>”
                  </>
                )}{" "}
                ·{" "}
                <Link href="/blog" className="font-bold text-[#226A3B] underline underline-offset-4">
                  Clear
                </Link>
              </p>
            )}

            {grid.length > 0 ? (
              <ul className="grid gap-x-6 gap-y-10 pt-3 sm:grid-cols-2">
                {grid.map((p, i) => (
                  <li key={p.slug}>
                    <PostCard post={p} index={i} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-[2rem] bg-[#edf3e7] p-10 text-center">
                <h2 className="text-2xl font-extrabold">Nothing here yet</h2>
                <p className="mt-2 text-[#3D4540]">Try another topic or search term.</p>
              </div>
            )}
          </div>

          <aside className="flex flex-col gap-6">
            <div className="rounded-[1.75rem] border border-[#226A3B]/10 bg-white p-6">
              <h2 className="text-2xl font-extrabold">Topics</h2>
              <ul className="mt-2">
                {(Object.keys(categories) as CategorySlug[]).map((slug) => (
                  <li key={slug} className="border-b border-[#226A3B]/10 last:border-0">
                    <Link
                      href={`/blog?category=${slug}`}
                      className="flex items-center justify-between py-3 font-medium text-[#3D4540] hover:text-[#226A3B]"
                    >
                      {categories[slug].name}
                      <span className="text-sm text-[#626B63]">
                        {posts.filter((p) => p.category === slug).length}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 lg:sticky lg:top-36">
              <div className="rounded-[1.75rem] border border-[#226A3B]/10 bg-white p-6">
              <h2 className="text-2xl font-extrabold">Popular reads</h2>
              <ul className="mt-3 space-y-4">
                {popular.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="group flex items-center gap-4">
                      <span className="relative h-[4.5rem] w-[4.5rem] shrink-0 overflow-hidden rounded-2xl">
                        <Image
                          src={p.cover}
                          alt=""
                          fill
                          sizes="72px"
                          className="object-cover transition-transform group-hover:scale-110"
                        />
                      </span>
                      <span>
                        <span className="block text-lg font-extrabold leading-tight text-[#226A3B] group-hover:text-[#4D8F92]">
                          {p.title}
                        </span>
                        <span className="text-xs text-[#626B63]">{formatDate(p.date)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <form
              action="/api/newsletter"
              method="post"
              className="theme-dark rounded-[1.75rem] bg-[#226A3B] p-6 text-white"
            >
              <h2 className="text-2xl font-extrabold leading-tight">
                Get little ideas <span className="hl">in your inbox</span>
              </h2>
              <p className="mt-2 text-sm text-[#E8EEE9]">One short email a month. No spam.</p>
              <label htmlFor="nl-email" className="sr-only">
                Email address
              </label>
              <input
                id="nl-email"
                type="email"
                name="email"
                required
                placeholder="Your email address"
                className="mt-4 w-full rounded-full bg-white px-5 py-3 text-base text-[#3D4540] outline-none placeholder:text-[#626B63]"
              />
              <button
                type="submit"
                className="mt-3 w-full rounded-full bg-[#F9BA00] px-5 py-3 font-bold text-[#226A3B] transition-colors hover:bg-[#ffd043]"
              >
                Subscribe
              </button>
            </form>
            </div>
          </aside>
        </section>

        {/* ───── CTA ───── */}
        <section className="px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#ffe8a0] px-6 py-14 text-center sm:px-10 sm:py-20">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#226A3B]">
              Admissions open 2026–27
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-[clamp(2rem,5.5vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight">
              Want to see IVAA <span className="hl">in person?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[#3D4540]">
              Visit our campus, meet our educators and ask us anything.
            </p>
            <Link
              href="/book-a-tour"
              className="mt-7 inline-block rounded-full bg-[#226A3B] px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-[#19522d]"
            >
              Book a Free Campus Tour
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

export default function BlogPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fffdf7]" />}>
      <BlogContent searchParams={searchParams} />
    </Suspense>
  );
}
