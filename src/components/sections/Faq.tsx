import { Reveal } from "@/components/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    question: "Does this replace our WhatsApp group?",
    answer:
      "It replaces the bookkeeping part — logging meals, tracking who paid what, settling up. You can keep the group chat for everything else.",
  },
  {
    question: "Who can see what?",
    answer:
      "Every signed-in member sees the shared ledger, the live meal rate, and the full activity log — nothing is hidden between members. Editing is scoped: you can log and edit your own entries, an admin approves what counts.",
  },
  {
    question: "What if I enter something wrong?",
    answer:
      "You can edit or clear your own pending entry any time before it's approved. Once approved, it's locked — ask your admin if it needs correcting.",
  },
  {
    question: "Can more than one person manage the mess?",
    answer:
      "Yes — an admin can promote another member to admin, so the mess keeps running smoothly even if one person is away.",
  },
  {
    question: "Do I need to install anything?",
    answer:
      "No — MessPilot runs in your browser, on your phone or desktop, no app store required.",
  },
  {
    question: "Is our data shared with other messes?",
    answer:
      "No — each MessPilot deployment serves one household's ledger only.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="text-sm font-semibold text-primary">FAQ</span>
        </Reveal>

        <Reveal delay={100}>
          <Accordion type="single" collapsible className="mt-8 w-full">
            {FAQS.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="font-heading text-base font-semibold tracking-tight text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
