import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { Button } from "@/components/Button";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ArticleJsonLd, FaqJsonLd } from "@/components/JsonLd";
import { CTASection } from "@/components/CTASection";
import { formatPostDate, getPost, posts } from "@/data/blog";
import { whatsappLink } from "@/data/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: { absolute: `${post.title} | Yousha` },
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Yousha Premium Auto Interiors logo: car upholstery and interiors in Worli, Mumbai" }],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return (
    <>
      <Hero
        image={post.image}
        eyebrow="Blog"
        title={post.title}
        sub={
          <>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time> · Yousha Premium Auto Interiors, Worli, Mumbai
          </>
        }
      />
      <article className="bg-stone">
        <Container className="py-16 sm:py-20">
          <div className="max-w-3xl space-y-12 text-[1.07rem] leading-relaxed">
            <div className="space-y-5">
              {post.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {post.sections.map((s) => (
              <section key={s.heading} className="space-y-5">
                <h2 className="text-[clamp(1.5rem,3vw,2rem)] leading-tight">{s.heading}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.bullets && (
                  <ul className="space-y-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-copper" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <div>
              <Button href={whatsappLink(post.waMessage)} variant="whatsapp" event="whatsapp_click" eventLabel={`blog-${post.slug}`}>
                <MessageCircle className="size-4" aria-hidden="true" />
                Send photos on WhatsApp
              </Button>
            </div>
            {post.faqs && post.faqs.length > 0 && (
              <section className="space-y-6">
                <h2 className="text-[clamp(1.5rem,3vw,2rem)] leading-tight">Questions</h2>
                <FAQAccordion items={post.faqs} />
                <FaqJsonLd faqs={post.faqs} />
              </section>
            )}
            <nav aria-label="Related services" className="border-t border-copper/20 pt-8">
              <h2 className="font-sans text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-copper-deep">Related services</h2>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {post.related.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="font-semibold underline underline-offset-4 hover:text-copper-deep">
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/blog" className="underline underline-offset-4 hover:text-copper-deep">
                    More guides
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          <ArticleJsonLd post={post} />
        </Container>
      </article>
      <CTASection waMessage={post.waMessage} />
    </>
  );
}
