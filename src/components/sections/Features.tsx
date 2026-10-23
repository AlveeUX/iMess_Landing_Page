import {
  CalendarCheck,
  Gauge,
  History,
  ShieldCheck,
  Smartphone,
  SplitSquareHorizontal,
} from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";

const FEATURES = [
  {
    icon: Gauge,
    title: "লাইভ মিল রেট",
    body: "কোনো মিল বা অনুমোদিত বাজারের এন্ট্রি বদলালেই সাথে সাথে নতুন করে হিসাব হয়ে যায়। কারো পাওনা-দেনা জানতে মাস শেষ হওয়া পর্যন্ত অপেক্ষা করতে হয় না।",
  },
  {
    icon: ShieldCheck,
    title: "বিল্ট-ইন অনুমোদন ব্যবস্থা",
    body: "সদস্যরা এন্ট্রি দেন; অ্যাডমিন অনুমোদন করেন। কোনো সদস্যের দেওয়া এন্ট্রি চুপচাপ সত্যি হয়ে যায় না — খাতার প্রতিটা সংখ্যাই যাচাই করা।",
  },
  {
    icon: History,
    title: "যে হিসাব কেউ মুছে ফেলতে পারে না",
    body: "প্রতিটা পরিবর্তন লেখা থাকে আর সব সদস্য সেটা দেখতে পান। গত সপ্তাহে কী হয়েছিল, সেটা কেউ বদলে দিতে পারে না।",
  },
  {
    icon: SplitSquareHorizontal,
    title: "বাসা ভাড়া আর ইউটিলিটি বিল, ভাগ হয় নিজে নিজেই",
    body: "ইউটিলিটি বিল সক্রিয় সব সদস্যের মধ্যে সমানভাবে ভাগ হয়ে যায়; ভাড়ার বিলে প্রত্যেকের আসল পাওনা আগে থেকেই বসানো থাকে।",
  },
  {
    icon: CalendarCheck,
    title: "শুধু মিল নয়, কাজের বুয়ার হিসাবও",
    body: "মেসের বুয়ার জন্য প্রোফাইল, দৈনিক উপস্থিতির ক্যালেন্ডার, আর কত টাকা বকেয়া তার লাইভ কার্ড।",
  },
  {
    icon: Smartphone,
    title: "আপনার ফোনের জন্যই বানানো",
    body: "বড় বড় বাটন, মিল লিখতে লাগে ১-২ ট্যাপ। রাত ১১টায় কাউকে আর ফোনে স্প্রেডশিট খুলতে হয় না।",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="text-sm font-semibold text-primary">ফিচার</span>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 100}>
              <Card className="h-full gap-3 border-border bg-surface p-6">
                <span className="flex size-10 items-center justify-center rounded-[4px] bg-accent-tint text-accent-foreground">
                  <feature.icon className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">{feature.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
