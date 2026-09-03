import { Eye, ShieldCheck, Smartphone } from "lucide-react";

import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    icon: Smartphone,
    title: "Log it.",
    body: "Meals, bazar, and deposits get entered right from your phone, the moment they happen.",
  },
  {
    icon: ShieldCheck,
    title: "Get it approved.",
    body: "Nothing counts until an admin confirms it — one tap, no spreadsheet reconciliation.",
  },
  {
    icon: Eye,
    title: "See the same number, always.",
    body: "Every member sees the same live meal rate and balance — not a number someone typed up later.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="text-sm font-semibold text-primary">
            From meal to settled, in three steps
          </span>
        </Reveal>

        <div className="relative mt-14">
          <div
            className="absolute inset-x-[16.5%] top-6 hidden h-px bg-border sm:block"
            aria-hidden="true"
          />
          <div className="grid gap-10 sm:grid-cols-3 sm:gap-6">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 120}>
                <div className="flex flex-col items-center text-center">
                  <span className="relative z-10 flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <step.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
