"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, CheckCircle2, AlertTriangle, ShieldAlert } from "lucide-react";
import { SOLUTIONS_DESKS } from "@/lib/solutions-data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function LandingEveryDesk() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeDeskSlug, setActiveDeskSlug] = useState(SOLUTIONS_DESKS[0].slug);

  useEffect(() => {
    if (!carouselApi) return;
    const onSelect = () => setActiveSlide(carouselApi.selectedScrollSnap());
    onSelect();
    carouselApi.on("select", onSelect);
    return () => {
      carouselApi.off("select", onSelect);
    };
  }, [carouselApi]);

  return (
    <section
      id="desks"
      className="py-20 md:py-28 text-[#252824]"
      aria-labelledby="desks-h"
    >
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Dedicated desk playbooks</p>
          <h2 id="desks-h" className="ss-h2 mx-auto mt-3 text-[#0e1a24]">
            Every desk connected
          </h2>
          <p className="lede mx-auto mt-3 text-[#3b4a57]">
            Built to reach every team that moves cargo and clears documents—select any desk to inspect its live
            operations or open its dedicated page.
          </p>
        </div>

        {/* Sidecar-style Editorial Portrait Carousel */}
        <div className="mt-10">
          <Carousel
            setApi={setCarouselApi}
            opts={{ align: "start", loop: false }}
            className="w-full"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {SOLUTIONS_DESKS.map((desk, i) => (
                  <button
                    key={desk.slug}
                    type="button"
                    aria-label={`Scroll to ${desk.title}`}
                    onClick={() => carouselApi?.scrollTo(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeSlide === i ? "w-7 bg-[#77836d]" : "w-2 bg-[#0e1a24]/25 hover:bg-[#0e1a24]/45"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <CarouselPrevious className="static translate-y-0 size-9 border-[#dedfd8] bg-white text-[#0e1a24] hover:bg-slate-100 hover:text-slate-900" />
                <CarouselNext className="static translate-y-0 size-9 border-[#dedfd8] bg-white text-[#0e1a24] hover:bg-slate-100 hover:text-slate-900" />
              </div>
            </div>

            <CarouselContent className="-ml-3.5">
              {SOLUTIONS_DESKS.map((desk) => (
                <CarouselItem
                  key={desk.slug}
                  className="pl-3.5 basis-[78%] sm:basis-[46%] md:basis-[32%] lg:basis-[24.5%]"
                >
                  <Link
                    href={`/solutions/${desk.slug}`}
                    onMouseEnter={() => setActiveDeskSlug(desk.slug)}
                    className="group relative block aspect-[3/4.1] overflow-hidden rounded-2xl border border-[#dedfd8] bg-[#e9e9df] shadow-[0_18px_36px_-18px_rgba(14,26,36,0.35)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={desk.image}
                      alt={desk.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10 transition-opacity group-hover:via-black/35" />

                    {/* Hover corner arrow */}
                    <span className="absolute top-3.5 right-3.5 flex size-8 items-center justify-center glass-panel rounded-lg transition-transform group-hover:scale-105">
                      <ArrowUpRight className="size-4" />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <span className="mono text-[10px] font-medium tracking-widest text-white/65">
                        {desk.deskCode}
                      </span>
                      <h3 className="mt-1 text-[1.25rem] font-semibold leading-tight tracking-tight text-white">
                        {desk.shortTitle}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-snug text-white/75">
                        {desk.tagline}
                      </p>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Interactive Role & Operations Tabbed Explorer */}
        <div className="mt-12">
          <Tabs value={activeDeskSlug} onValueChange={setActiveDeskSlug} className="w-full">
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="text-[1.25rem] font-semibold tracking-tight text-[#0e1a24]">
                  Inspect operations by desk
                </h3>
                <p className="text-[0.875rem] text-[#3b4a57]">
                  Switch tabs to preview each team&apos;s workflows, checks, and live output cards.
                </p>
              </div>
              <TabsList className="h-auto w-fit max-w-full flex-wrap justify-start gap-1 rounded-xl border border-[#dedfd8] bg-white/85 p-1.5">
                {SOLUTIONS_DESKS.map((desk) => (
                  <TabsTrigger
                    key={desk.slug}
                    value={desk.slug}
                    className="whitespace-nowrap rounded-lg px-3 py-1.5 text-[12.5px] font-medium text-[#3b4a57] data-active:bg-[var(--glass-selected)] data-active:text-slate-900"
                  >
                    {desk.shortTitle}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {SOLUTIONS_DESKS.map((desk) => (
              <TabsContent key={desk.slug} value={desk.slug} className="mt-5">
                <Card className="overflow-hidden border-[#dedfd8] bg-white shadow-[0_18px_40px_-18px_rgba(14,26,36,0.18)] ring-0 py-0">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col gap-4 border-b border-[#e6e6df] pb-6 md:flex-row md:items-end md:justify-between">
                      <div className="max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="outline" className="rounded-full border-[#dedfd8] bg-[#f6f6f1] text-[#3b4a57]">
                            {desk.deskCode}
                          </Badge>
                          <Badge className="rounded-full bg-slate-100 text-slate-700">
                            {desk.headlineStat.label}: {desk.headlineStat.value}
                          </Badge>
                        </div>
                        <h4 className="mt-3 text-[1.5rem] font-semibold tracking-tight text-[#0e1a24]">
                          {desk.title}
                        </h4>
                        <p className="mt-1.5 text-[0.95rem] leading-relaxed text-[#3b4a57]">{desk.heroSummary}</p>
                      </div>

                      <Button
                        asChild
                        className="h-10 shrink-0 rounded-xl px-5 text-[13px] font-semibold "
                      >
                        <Link href={`/solutions/${desk.slug}`}>
                          <span>Open {desk.shortTitle} page</span>
                          <ArrowRight data-icon="inline-end" className="size-4" />
                        </Link>
                      </Button>
                    </div>

                    {/* 3 operational modules inside this desk */}
                    <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
                      {desk.operations.map((op) => (
                        <div
                          key={op.id}
                          className="flex flex-col justify-between rounded-xl border border-[#e6e6df] bg-[#f6f6f1] p-5"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#3b4a57]">
                                {op.label}
                              </span>
                              <span className="mono rounded-md bg-white px-2 py-0.5 text-[10.5px] font-medium text-[#0e1a24] border border-[#e6e6df]">
                                {op.sample.badge}
                              </span>
                            </div>
                            <h5 className="mt-2 text-[1.05rem] font-semibold leading-snug text-[#0e1a24]">
                              {op.headline}
                            </h5>
                            <p className="mt-1.5 text-[0.84rem] leading-relaxed text-[#3b4a57]">{op.summary}</p>

                            <ul className="mt-4 flex flex-col gap-1.5">
                              {op.checks.map((chk) => (
                                <li key={chk} className="flex items-start gap-2 text-[12px] text-[#0e1a24]">
                                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-[#527461]" />
                                  <span>{chk}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-5 rounded-lg border border-[#e6e6df] bg-white p-3">
                            <div className="mb-2 text-[11px] font-semibold text-[#0e1a24]">{op.sample.title}</div>
                            <div className="flex flex-col gap-1.5">
                              {op.sample.rows.slice(0, 3).map((r) => (
                                <div
                                  key={r.label}
                                  className="flex items-center justify-between gap-2 text-[11px] border-t border-slate-100 pt-1.5 first:border-t-0 first:pt-0"
                                >
                                  <span className="text-[#66727d]">{r.label}</span>
                                  <span
                                    className={`mono inline-flex items-center gap-1 font-medium text-right ${
                                      r.status === "risk"
                                        ? "text-red-700"
                                        : r.status === "warn"
                                        ? "text-amber-700"
                                        : "text-[#0e1a24]"
                                    }`}
                                  >
                                    {r.status === "risk" && <ShieldAlert className="size-3 shrink-0" />}
                                    {r.status === "warn" && <AlertTriangle className="size-3 shrink-0" />}
                                    {r.value}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
