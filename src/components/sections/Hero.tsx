import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { APP_URL } from "@/lib/config";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start gap-6">
            <span className="text-sm font-semibold text-primary">
              Built for messes, not spreadsheets
            </span>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
              Your mess's money, finally making sense.
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              MessPilot turns meals, bazar runs, and deposits into one live
              ledger — so nobody has to reconstruct the month by hand ever
              again.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <a href={APP_URL}>
                  Get MessPilot for your mess
                  <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#how-it-works">See how it works</a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              No spreadsheet. No end-of-month guesswork.
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          {/* TODO: replace the coded hero mockup with a real product screenshot once available */}
          <div className="relative">
            <div
              className="absolute -inset-10 -z-10 rounded-full bg-primary/20 blur-3xl"
              aria-hidden="true"
            />
            <Card className="border-border bg-surface p-6 shadow-2xl sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  Your dashboard
                </span>
                <Badge className="bg-primary text-primary-foreground">
                  Live rate
                </Badge>
              </div>

              <div className="mt-5">
                <p className="text-xs text-muted-foreground">Live meal rate</p>
                <div className="mt-1 flex items-baseline gap-1.5 font-heading">
                  <span className="text-4xl font-bold text-foreground sm:text-5xl">
                    ৳68.50
                  </span>
                  <span className="text-base font-medium text-muted-foreground">
                    / meal
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  ৳8,220 approved bazar ÷ 120 approved meals
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-[4px] border border-border bg-surface-raised p-3">
                  <p className="text-xs text-muted-foreground">Meals</p>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    18
                  </p>
                </div>
                <div className="rounded-[4px] border border-border bg-surface-raised p-3">
                  <p className="text-xs text-muted-foreground">Bazar MTD</p>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    ৳9,730
                  </p>
                </div>
                <div className="rounded-[4px] border border-border bg-surface-raised p-3">
                  <p className="text-xs text-muted-foreground">Net due</p>
                  <p className="mt-1 text-lg font-semibold text-destructive">
                    ৳320
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
