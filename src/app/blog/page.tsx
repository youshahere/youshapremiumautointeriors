import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { CTASection } from "@/components/CTASection";
import { formatPostDate, posts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Car Interior Care Blog | Tips from a Mumbai Upholstery Workshop",
  description:
    "Guides from Yousha's Worli workshop on car upholstery, leather seat care, roof liners and interiors for luxury and everyday cars in Mumbai.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <>
      <Hero
        image="leather-interior"
        eyebrow="Blog"
        title="Car interior care, explained."
        sub="Plain-English guides from our workshop in Worli, Mumbai."
      />
      <section className="bg-stone">
        <Container className="py-16 sm:py-24">
          <ul className="grid gap-8 md:grid-cols-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <article className="panel-stitch flex h-full flex-col rounded-2xl bg-paper p-7 [--stitch-color:rgb(143_70_32/0.32)] sm:p-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  </p>
                  <h2 className="mt-3 text-[1.45rem] leading-tight">
                    <Link href={`/blog/${post.slug}`} className="hover:text-copper-deep">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-4 flex-1 text-muted">{post.description}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-6 font-semibold text-copper-deep underline underline-offset-4"
                    aria-label={`Read: ${post.title}`}
                  >
                    Read the guide
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
