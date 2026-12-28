import { useEffect, useState } from "react";
import { ChevronDown } from "@/lib/icons";
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import { playSound } from "@/hooks/useSoundEffect";
import { faqs } from "@/data/faqs";

const FAQSection = () => {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    queueMicrotask(() => setHydrated(true));
  }, []);

  const handleToggle = () => {
    playSound("/sounds/external-link.mp3", 0.25);
  };

  return (
    <section id="faq" className="relative scroll-mt-24 bg-secondary py-24 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-5xl">
              Questions, answered
            </h2>
            <p className="mt-6 max-w-sm text-lg text-muted-foreground">
              Joining BGMI and Free Fire rooms, entry fees, and UPI payouts.
              Still stuck?
            </p>
            <a
              href="/contact"
              className="mt-6 inline-flex font-semibold text-primary underline-offset-4 hover:underline"
            >
              Talk to support
            </a>
          </div>

          {hydrated ? (
            <GlassAccordion
              variant="tiles"
              tempo="quick"
              bounce={false}
              keepMounted
              hiddenUntilFound
              onValueChange={handleToggle}
              className="dark w-full text-foreground"
            >
              {faqs.map((faq, index) => (
                <GlassAccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  className="border-border"
                >
                  <GlassAccordionTrigger className="text-left text-base font-semibold text-foreground sm:text-lg">
                    {faq.question}
                  </GlassAccordionTrigger>
                  <GlassAccordionContent className="text-base leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </GlassAccordionContent>
                </GlassAccordionItem>
              ))}
            </GlassAccordion>
          ) : (
            <div className="flex w-full flex-col">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group border border-border bg-black/60 px-6 first:rounded-t-[18px] last:rounded-b-[18px] [&+details]:-mt-px"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-semibold text-foreground sm:text-lg [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown
                      className="size-4 shrink-0 opacity-60 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-4 text-base leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
