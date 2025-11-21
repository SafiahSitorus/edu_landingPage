"use client";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export default function FAQSection() {
  return (
    <section className="py-12 px-15  md:flex md:items-center md:justify-between gap-8">
      <h2 className="text-2xl font-semibold mb-4">Pertanyaan yang sering diajukan</h2>
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>Bagaimana cara kerja poin?</AccordionTrigger>
          <AccordionContent>Poin dikumpulkan dari aktivitas belajar dan transaksi.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Bagaimana cara mendapatkan poin?</AccordionTrigger>
          <AccordionContent>Dengan membeli konten atau berpartisipasi di event Edusav.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}
