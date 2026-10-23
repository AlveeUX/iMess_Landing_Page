import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";

export function BuiltForMesses() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <Reveal>
          <div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
              প্রতিটা মেস চলে একই দুইটা সংখ্যায়।
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              মেসের কোনো হিসাব বিভাগ লাগে না — লাগে শুধু সেই দুইটা সংখ্যা, যেগুলো
              এমনিতেই সৎ থাকে।
            </p>
            <p className="mt-6 text-sm text-muted-foreground">
              ব্যস, এটুকুই। কোনো লুকানো সূত্র নেই, "অ্যাডমিনকে জিজ্ঞেস করুন" বলারও
              দরকার নেই — প্রতিটা সদস্য নিজেই দেখতে পারেন তার সংখ্যাটা কীভাবে এলো।
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <Card className="gap-6 border-border bg-surface-raised p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                মিল রেট
              </p>
              <p className="mt-2 font-heading text-lg font-semibold text-foreground sm:text-xl">
                মিল রেট <span className="text-primary">=</span> মোট অনুমোদিত
                বাজার <span className="text-primary">÷</span> মোট অনুমোদিত মিল
              </p>
            </div>
            <div className="h-px bg-border" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                আপনার ব্যালেন্স
              </p>
              <p className="mt-2 font-heading text-lg font-semibold text-foreground sm:text-xl">
                আপনার ব্যালেন্স <span className="text-primary">=</span> আপনার
                জমা <span className="text-primary">−</span> (আপনার মিল{" "}
                <span className="text-primary">×</span> মিল রেট)
              </p>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
