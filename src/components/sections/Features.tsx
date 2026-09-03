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
    title: "Live meal rate",
    body: "Recalculated the instant a meal or an approved bazar entry changes. Nobody waits until month-end to find out what they owe.",
  },
  {
    icon: ShieldCheck,
    title: "Built-in approval",
    body: "Members submit; an admin approves. Nothing a member enters silently becomes truth — every number on the ledger has been signed off.",
  },
  {
    icon: History,
    title: "A record nobody can edit away",
    body: "Every change is logged and visible to every member. Nobody can rewrite what happened last week.",
  },
  {
    icon: SplitSquareHorizontal,
    title: "Rent & utility bills, split automatically",
    body: "Utility bills split evenly across active members; rent bills pre-filled from what each member actually owes.",
  },
  {
    icon: CalendarCheck,
    title: "Maid tracking, not just meals",
    body: "A profile, a daily attendance calendar, and a live payable-amount card for the mess's household help.",
  },
  {
    icon: Smartphone,
    title: "Built for your phone",
    body: "Large tap targets, 1–2 taps to log a meal. Nobody's opening a spreadsheet from their phone at 11pm again.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="text-sm font-semibold text-primary">Features</span>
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
