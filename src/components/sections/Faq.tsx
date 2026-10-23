import { Reveal } from "@/components/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    question: "এটা কি আমাদের হোয়াটসঅ্যাপ গ্রুপের বদলে ব্যবহার করব?",
    answer:
      "এটা শুধু হিসাব রাখার কাজটা বদলে দেয় — মিল লেখা, কে কত দিল সেটা ট্র্যাক করা, হিসাব মেটানো। বাকি সবকিছুর জন্য গ্রুপ চ্যাট রেখে দিতে পারেন।",
  },
  {
    question: "কে কী দেখতে পাবে?",
    answer:
      "লগইন করা প্রতিটা সদস্য শেয়ার করা খাতা, লাইভ মিল রেট, আর পুরো অ্যাক্টিভিটি লগ দেখতে পান — সদস্যদের মধ্যে কিছুই লুকানো থাকে না। এডিট করার ক্ষমতা সীমিত: নিজের এন্ট্রি নিজে লিখতে ও এডিট করতে পারবেন, আর অ্যাডমিন সেটা অনুমোদন করেন।",
  },
  {
    question: "ভুল কিছু লিখে ফেললে কী হবে?",
    answer:
      "অনুমোদনের আগে যেকোনো সময় নিজের পেন্ডিং এন্ট্রি এডিট বা মুছে ফেলতে পারবেন। একবার অনুমোদন হয়ে গেলে সেটা লক হয়ে যায় — ঠিক করতে হলে অ্যাডমিনকে বলুন।",
  },
  {
    question: "একের বেশি মানুষ কি মেস ম্যানেজ করতে পারবে?",
    answer:
      "হ্যাঁ — একজন অ্যাডমিন অন্য কোনো সদস্যকে অ্যাডমিন বানাতে পারেন, যাতে একজন না থাকলেও মেস ঠিকঠাক চলতে থাকে।",
  },
  {
    question: "কিছু কি ইনস্টল করতে হবে?",
    answer:
      "না — মেসপাইলট চলে আপনার ব্রাউজারে, ফোনে বা ডেস্কটপে, অ্যাপ স্টোরের দরকার নেই।",
  },
  {
    question: "আমাদের তথ্য কি অন্য মেসের সাথে শেয়ার হয়?",
    answer:
      "না — প্রতিটা মেসপাইলট ইনস্টলেশন শুধু একটা মেসের খাতা নিয়েই কাজ করে।",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="text-sm font-semibold text-primary">প্রশ্নোত্তর</span>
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
