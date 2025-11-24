"use client";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export default function FAQSection({ lang }: { lang: "id" | "en" }) {
  return (
    <section className="py-12 px-6 md:px-20">
      
      <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-8">

        {/* TITLE */}
        <h2 className="text-2xl md:text-3xl font-semibold">
          Pertanyaan yang sering diajukan
        </h2>

        {/* ACCORDION */}
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>
              Bagaimana cara kerja poin?
            </AccordionTrigger>
            <AccordionContent>
              Poin dikumpulkan dari aktivitas belajar dan transaksi.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger>
              Bagaimana cara mendapatkan poin?
            </AccordionTrigger>
            <AccordionContent>
              Dengan membeli konten atau berpartisipasi di event Edusav.
            </AccordionContent>
          </AccordionItem>
        </Accordion>

      </div>

    </section>
  );
}
