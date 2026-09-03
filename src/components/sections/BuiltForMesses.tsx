import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";

export function BuiltForMesses() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <Reveal>
          <div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
              Every mess runs on the same two numbers.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A mess doesn't need a finance department — it needs the two
              numbers that actually matter, kept honest automatically.
            </p>
            <p className="mt-6 text-sm text-muted-foreground">
              That's it. No hidden formula, no "ask the admin" — every member
              can see exactly how their number was reached.
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <Card className="gap-6 border-border bg-surface-raised p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Meal rate
              </p>
              <p className="mt-2 font-heading text-lg font-semibold text-foreground sm:text-xl">
                meal rate <span className="text-primary">=</span> total
                approved bazar <span className="text-primary">÷</span> total
                approved meals
              </p>
            </div>
            <div className="h-px bg-border" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Your balance
              </p>
              <p className="mt-2 font-heading text-lg font-semibold text-foreground sm:text-xl">
                your balance <span className="text-primary">=</span> your
                deposits <span className="text-primary">−</span> (your meals{" "}
                <span className="text-primary">×</span> meal rate)
              </p>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
