import { Utensils } from "lucide-react";

import { cn } from "@/lib/utils";

// TODO: confirm whether to reuse the app's existing "Mess Pilot" logo asset or keep this coded wordmark
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <span className="flex size-8 items-center justify-center rounded-[4px] bg-primary text-primary-foreground">
        <Utensils className="size-4" strokeWidth={2.5} />
      </span>
      <span className="font-heading text-lg font-bold tracking-tight text-foreground">
        MessPilot
      </span>
    </span>
  );
}
