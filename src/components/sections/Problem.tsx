import { CircleHelp, ReceiptText, Users } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";

const PROBLEMS = [
  {
    icon: Users,
    title: "Someone always miscounts.",
    body: "A week of meals gets logged from memory, and it's never quite right.",
  },
  {
    icon: ReceiptText,
    title: "Expenses vanish or double up.",
    body: "One grocery run gets logged twice in the group chat; another never makes it in at all.",
  },
  {
    icon: CircleHelp,
    title: "Month-end is a mystery.",
    body: "By the time the final number shows up, nobody can explain how it was calculated — or defend it.",
  },
];

export function Problem() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="text-sm font-semibold text-primary">You know this mess</span>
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
