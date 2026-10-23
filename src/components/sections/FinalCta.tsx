import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { APP_URL } from "@/lib/config";

export function FinalCta() {
  return (
    <section className="bg-surface-raised py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
            হাতে হিসাব মেলানো বন্ধ করুন।
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            আপনার মেসে মেসপাইলট চালু করুন।
          </p>
          <Button size="lg" asChild className="mt-8">
            <a href={APP_URL}>আপনার মেসের জন্য মেসপাইলট নিন</a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
