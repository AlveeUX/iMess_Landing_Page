import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Smartphone } from 'lucide-react';

export function MobileAppSection() {
  return (
    <section className="relative py-16 sm:py-24 bg-gradient-to-b from-background via-background to-muted/30">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-accent/5 to-transparent rounded-3xl blur-3xl -z-10" />

        {/* Main Content */}
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left - Phone Mockups */}
          <div className="relative hidden lg:flex justify-center items-center gap-6">
            {/* Phone 1 */}
            <Card className="relative w-40 h-80 bg-card border-border overflow-hidden shadow-lg">
              <div className="absolute top-0 left-0 right-0 h-8 bg-foreground/10 flex items-center justify-center text-xs font-semibold">
                iMES App
              </div>
              <div className="p-4 pt-12 space-y-3 text-xs text-muted-foreground">
                <div className="h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Smartphone className="h-6 w-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-muted rounded w-3/4" />
                  <div className="h-2 bg-muted rounded w-full" />
                  <div className="h-2 bg-muted rounded w-2/3" />
                </div>
              </div>
            </Card>

            {/* Phone 2 */}
            <Card className="relative w-40 h-80 bg-card border-border overflow-hidden shadow-lg transform translate-y-8">
              <div className="absolute top-0 left-0 right-0 h-8 bg-foreground/10 flex items-center justify-center text-xs font-semibold">
                iMES App
              </div>
              <div className="p-4 pt-12 space-y-3 text-xs text-muted-foreground">
                <div className="h-16 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Smartphone className="h-6 w-6 text-accent" />
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-muted rounded w-2/3" />
                  <div className="h-2 bg-muted rounded w-full" />
                  <div className="h-2 bg-muted rounded w-3/4" />
                </div>
              </div>
            </Card>
          </div>

          {/* Right - Content */}
          <div className="flex flex-col gap-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                <span className="text-primary">iMES</span> মোবাইল অ্যাপ
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                আপনার হাতের মুঠোয় সম্পূর্ণ মেস ম্যানেজমেন্ট। যেকোনো জায়গা থেকে, যেকোনো সময় অ্যাক্সেস করুন।
              </p>
            </div>

            {/* Coming Soon Badge */}
            <div className="inline-flex items-center gap-2 w-fit">
              <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold">
                শীঘ্রই আসছে
              </span>
            </div>

            {/* Features Preview */}
            <div className="space-y-3">
              {[
                'অফলাইন মোড সাপোর্ট',
                'পুশ নোটিফিকেশন',
                'দ্রুত খাবার বুকিং',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
              >
                নোটিফাই করুন
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border text-foreground hover:bg-accent hover:text-accent-foreground font-semibold"
              >
                বিস্তারিত জানুন
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
