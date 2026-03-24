import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How quickly can you get to me in an emergency?", a: "For most Malvern and surrounding area calls, we aim to be with you within 20–30 minutes. We operate 24/7, 365 days a year." },
  { q: "Do you charge a call-out fee?", a: "We provide a clear quote before any work begins. There are no hidden call-out charges or surprise fees." },
  { q: "Are you insured and accredited?", a: "Yes. We are MLA (Master Locksmith Association) trained, fully insured, and DBS checked." },
  { q: "Can you replace locks on the same visit?", a: "In most cases, yes. We carry a wide range of high-security locks in our van so we can fit them on the spot." },
  { q: "Do you work with landlords and letting agents?", a: "Absolutely. We offer tenant changeover lock changes, master key systems, and ongoing property security packages." },
  { q: "What types of doors and locks do you work with?", a: "We work with uPVC, composite, timber doors, multi-point locking systems, euro cylinders, mortice locks, and more." },
];

const FAQ = () => {
  return (
    <section className="section-padding bg-warm-stone">
      <div className="container-content">
        <div className="max-w-[720px] mx-auto">
          <div className="text-center mb-8 md:mb-14">
            <span className="eyebrow text-steel-blue mb-3 block">FAQ</span>
            <h2 className="font-heading font-bold text-[28px] md:text-[32px] tracking-[-0.015em] text-foreground">
              Common Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="machined-panel px-4 md:px-6 border-none"
              >
                <AccordionTrigger className="text-left font-heading font-semibold text-[14px] md:text-[15px] text-foreground py-4 md:py-5 hover:no-underline min-h-[44px]">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground pb-4 md:pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
