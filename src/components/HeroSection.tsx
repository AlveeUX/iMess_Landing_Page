import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden bg-background pt-20 pb-12 sm:pt-32 sm:pb-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
                স্মার্ট <span className="text-primary">মেস</span> ম্যানেজমেন্ট এখন আপনার হাতে
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                ডিজিটাল ম্যানেজমেন্টে সময় বাঁচান, হিসাব রাখুন সহজে
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base"
              >
                ফ্রি শুরু করুন
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border text-foreground hover:bg-accent hover:text-accent-foreground font-semibold text-base"
              >
                ডেমো দেখুন
              </Button>
            </div>

            {/* Trust Badge */}
            <div className="pt-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="h-8 w-8 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center text-xs font-bold text-primary"
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  <span className="text-foreground font-semibold">২০০০+</span> মেস ব্যবহার করছে
                </span>
              </div>
            </div>
          </div>

          {/* Right - Dashboard Mockup */}
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10 rounded-2xl blur-3xl" />
            <Card className="relative overflow-hidden bg-card border-border shadow-lg">
              <div className="p-6 space-y-4">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground">আপনার ড্যাশবোর্ড</h3>
                  <Badge variant="outline" className="text-xs">লাইভ</Badge>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3 pt-4">
                  <div className="rounded-lg bg-primary/10 p-4">
                    <div className="text-2xl font-bold text-primary">২৪</div>
                    <div className="text-xs text-muted-foreground mt-1">আজকের খাবার</div>
                  </div>
                  <div className="rounded-lg bg-accent/10 p-4">
                    <div className="text-2xl font-bold text-accent">৳৪,৫০০</div>
                    <div className="text-xs text-muted-foreground mt-1">মাসিক খরচ</div>
                  </div>
                  <div className="rounded-lg bg-green-500/10 p-4">
                    <div className="text-2xl font-bold text-green-600">+৳২০০</div>
                    <div className="text-xs text-muted-foreground mt-1">আপনার ব্যালেন্স</div>
                  </div>
                </div>

                {/* Chart Placeholder */}
                <div className="mt-6 pt-4 border-t border-border">
                  <div className="h-24 bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg flex items-center justify-center">
                    <span className="text-xs text-muted-foreground">মিল ট্র্যাকিং চার্ট</span>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between p-2 rounded hover:bg-muted/50">
                    <span className="text-xs text-muted-foreground">দুপুরের খাবার</span>
                    <span className="text-xs font-semibold text-foreground">রেজিস্টার করা হয়েছে</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded hover:bg-muted/50">
                    <span className="text-xs text-muted-foreground">সন্ধ্যার খাবার</span>
                    <span className="text-xs font-semibold text-foreground">অপেক্ষায়</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
