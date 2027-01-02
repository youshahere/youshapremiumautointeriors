import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { CTASection } from "@/components/CTASection";
import { site, whatsappLink } from "@/data/site";
import { priceGroups, seatCoverStyles, type PriceItem } from "@/data/prices";

export const metadata: Metadata = {
  title: "Car Interior Services & Prices in Mumbai",
  description:
    "Yousha price list: custom seat covers ₹10,000 to ₹20,000 a set incl. GST, floor lamination, steering wraps, interior trim and body covers. Worli, Mumbai workshop.",
  alternates: { canonical: "/prices" },
};

function PriceCard({ item }: { item: PriceItem }) {
  return (
    <article className="panel-stitch flex h-full flex-col overflow-hidden rounded-2xl bg-paper [--stitch-color:rgb(143_70_32/0.32)]">
      <div className="relative aspect-[960/556] w-full">
        <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-[1.3rem] leading-tight">{item.title}</h3>
        <p className="mt-1 text-sm font-semibold uppercase tracking-[0.12em] text-muted">{item.subtitle}</p>
        <p className="mt-4 font-display text-[1.6rem] font-semibold text-copper-deep">
          {item.price}
          {item.priceNote && <span className="ml-2 text-base font-medium text-muted">{item.priceNote}</span>}
        </p>
        <ul className="mt-3 flex-1 space-y-1.5 text-[0.97rem] text-muted">
          {item.points.map((p) => (
            <li key={p} className="flex gap-2">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-copper" />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button href={whatsappLink(item.waMessage)} variant="whatsapp" size="sm" event="whatsapp_click" eventLabel={`prices-${item.id}`}>
            <MessageCircle className="size-4" aria-hidden="true" />
            Ask on WhatsApp
          </Button>
          {item.href && (
            <Link href={item.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-ink underline underline-offset-4">
              More details
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default function PricesPage() {
  return (
    <>
      <Hero
        image="leather-interior"
        eyebrow="Services & Prices"
        title="Clear prices for your car's interior."
        sub={
          <>
            Starting prices for our most asked-for work, from the Yousha workshop in Worli, Mumbai. The final price depends on your car, the
            material and the design. Send your car model and a photo on WhatsApp to{" "}
            <a href={whatsappLink()} className="font-semibold underline underline-offset-4">
              {site.phone.replace("+91 ", "")}
            </a>{" "}
            for an exact quote.
          </>
        }
      />

      <section className="bg-stone">
        <Container className="py-20 sm:py-24">
          <SectionHeading
            eyebrow="Seat covers"
            title="Custom seat covers and upholstery"
            description="Cut and stitched to your car's seats, in the colour and design you choose: plain, quilted or dual-tone."
          />
          <div className="panel-stitch mt-10 rounded-2xl bg-ink p-8 text-paper [--stitch-color:rgb(217_138_87/0.4)] sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-copper-light">Full set of seat covers</p>
            <p className="mt-3 font-display text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-tight">
              ₹10,000 to ₹20,000 <span className="text-lg font-medium text-[#cfd9d3]">including GST</span>
            </p>
            <p className="mt-3 text-lg font-semibold text-paper">
              7-seaters: ₹12,000 to ₹22,000 <span className="font-medium text-[#cfd9d3]">including GST</span>
            </p>
            <p className="mt-3 max-w-2xl text-[#cfd9d3]">
              The exact price depends on the car, the design and the material. Dual-tone and bespoke designs are priced on request.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button href={whatsappLink("Hi Yousha, I'd like a quote for custom seat covers. My car is: ")} variant="whatsapp" event="whatsapp_click" eventLabel="prices-seat-covers">
                <MessageCircle className="size-4" aria-hidden="true" />
                Get a seat cover quote
              </Button>
              <Link href="/services/car-seat-covers" className="inline-flex min-h-12 items-center px-2 font-semibold text-copper-light underline underline-offset-4">
                Designs, materials and how it works
              </Link>
            </div>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {seatCoverStyles.map((s) => (
              <li key={s.title} className="overflow-hidden rounded-2xl bg-paper">
                <div className="relative aspect-[960/556] w-full">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                          </div>
                <p className="px-5 py-4 text-[0.97rem] font-semibold">{s.title}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-paper">
        <Container className="py-20 sm:py-24">
          <SectionHeading
            eyebrow="More services"
            title="Floors, steering wheels, trim and covers"
            description="Starting prices. GST at 18% is added to these."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {priceGroups.flatMap((g) => g.items).map((item) => (
              <PriceCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-stone">
        <Container className="py-14">
          <div className="max-w-3xl space-y-3 text-[0.95rem] text-muted">
            <p>
              <strong className="text-ink">About these prices.</strong> Seat cover prices include GST. All other prices are starting prices
              and GST at 18% is added. We confirm the final price before any work starts.
            </p>
            <p className="flex flex-wrap items-center gap-2">
              <Phone className="size-4 text-copper-deep" aria-hidden="true" />
              Call or WhatsApp{" "}
              <a href={site.phoneHref} className="font-semibold text-ink underline underline-offset-4">
                {site.phone}
              </a>
              {site.altPhones.map((p) => (
                <span key={p.href}>
                  ·{" "}
                  <a href={p.href} className="font-semibold text-ink underline underline-offset-4">
                    {p.label}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </Container>
      </section>

      <CTASection waMessage="Hi Yousha, I saw your price list and would like a quote." />
    </>
  );
}
