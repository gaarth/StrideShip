"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

interface FAQItem {
  q: string;
  a: string;
}

export function FAQContent({ items }: { items: FAQItem[] }) {
  return (
    <div className="mx-auto max-w-[820px]">
      <Accordion type="single" collapsible className="flex flex-col gap-3">
        {items.map((item, i) => (
          <Card
            key={i}
            className="overflow-hidden rounded-2xl border border-[#c9d5e2] bg-white shadow-[0_6px_24px_-8px_rgba(14,26,36,0.08)] ring-0 py-0"
          >
            <AccordionItem value={`faq-${i}`} className="border-b-0">
              <AccordionTrigger className="px-6 py-5 text-left text-[1.02rem] font-semibold leading-snug text-[#0F172A] hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-5 pt-0">
                <div className="mb-4 h-px bg-[#e2e8f0]" />
                <p className="text-[0.94rem] leading-relaxed text-[#475569]">{item.a}</p>
              </AccordionContent>
            </AccordionItem>
          </Card>
        ))}
      </Accordion>
    </div>
  );
}
