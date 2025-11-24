"use client";

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { FAQSECTION } from "@/utils/textContent";

export default function FAQSection({ lang }: { lang: "id" | "en" }) {
  const text = FAQSECTION[lang];

  return (
    <section className="py-12 px-6 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-8">

        {/* TITLE */}
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold">{text.title}</h2>
          <p className="mt-3 text-gray-600">{text.subtitle}</p>
        </div>

        {/* ACCORDION */}
        <div>
          <Accordion type="single" collapsible className="w-full">
            {text.items.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>
                  {item.answer.includes("\n") ? (
                    <ol className="list-decimal list-inside ml-4 mb-2">
                      {item.answer
                        .split("\n")
                        .filter(line => line.trim() !== "")
                        .map((line, idx) => (
                          <li key={idx}>{line.replace(/^\d+\.\s*/, "")}</li>
                        ))}
                    </ol>
                  ) : (
                    <p className="mb-2">{item.answer}</p>
                  )}
                  {item.hyperlink && (
                    <a href="#" className="text-teal-600 hover:underline text-sm">
                      {item.hyperlink}
                    </a>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </section>
  );
}
