import { ChevronDown } from "lucide-react";
import { playSound } from "@/hooks/useSoundEffect";
import { faqs } from "@/data/faqs";

const FAQSection = () => {
  const handleToggle = () => {
    playSound("/sounds/external-link.mp3", 0.25);
  };

  return (
    <section id="faq" className="relative bg-secondary py-24 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-5xl">
              Questions, answered
            </h2>
            <p className="mt-6 max-w-sm text-lg text-muted-foreground">
              Joining BGMI and Free Fire rooms, entry fees, and UPI payouts. Still stuck?
            </p>
            <a
              href="/contact"
              className="mt-6 inline-flex font-semibold text-primary underline-offset-4 hover:underline"
            >
              Talk to support
            </a>
          </div>

          <div className="divide-y divide-border/60">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                onToggle={handleToggle}
                className="group"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-left text-lg font-semibold text-foreground transition-colors hover:text-primary md:text-xl [&::-webkit-details-marker]:hidden">
                  <h3 className="m-0 font-semibold text-inherit">{faq.question}</h3>
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
