import { CircleHelp, ReceiptText, Users } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";

const PROBLEMS = [
  {
    icon: Users,
    title: "কেউ না কেউ সবসময় হিসাবে ভুল করে।",
    body: "এক সপ্তাহের মিল স্মৃতি থেকে লেখা হয়, আর সেটা কখনোই ঠিক হয় না।",
  },
  {
    icon: ReceiptText,
    title: "খরচ হারিয়ে যায়, নয়তো দুইবার লেখা হয়।",
    body: "একবার বাজার করার হিসাব গ্রুপ চ্যাটে দুইবার লেখা হয়; আরেকবারেরটা কখনোই ওঠে না।",
  },
  {
    icon: CircleHelp,
    title: "মাস শেষে হিসাব রহস্য হয়ে দাঁড়ায়।",
    body: "শেষ সংখ্যাটা যখন আসে, তখন কেউ বলতে পারে না এটা কীভাবে হিসাব হলো — বা এর পক্ষে যুক্তি দিতে পারে না।",
  },
];

export function Problem() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="text-sm font-semibold text-primary">এই মেসের ঝামেলা আপনার চেনা</span>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {PROBLEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <Card className="h-full gap-3 border-border bg-surface p-6">
                <span className="flex size-10 items-center justify-center rounded-[4px] bg-accent-tint text-accent-foreground">
                  <item.icon className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
