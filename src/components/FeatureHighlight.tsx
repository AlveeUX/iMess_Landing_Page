import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export function FeatureHighlight() {
  return (
    <section className="relative py-16 sm:py-24 bg-gradient-to-b from-background via-background to-muted/30">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left - Image Placeholder */}
          <div className="relative hidden lg:block order-2 lg:order-1">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-accent/10 to-transparent rounded-2xl blur-3xl" />
            <Card className="relative h-96 bg-card border-border overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">💼</div>
                  <p className="text-muted-foreground text-sm">ডিজিটাল ড্যাশবোর্ড</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Right - Content */}
          <div className="flex flex-col gap-6 order-1 lg:order-2">
            <div className="space-y-4">
              <div className="inline-block">
                <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                  প্রধান সমাধান
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                স্মার্ট মেস ম্যানেজমেন্ট এখন <span className="text-primary">iMES</span> এর সাথে
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                সব হিসাব, মিল এবং খরচ এখন এক প্ল্যাটফর্মে। রিয়েল-টাইম আপডেট এবং স্বচ্ছ ব্যবস্থাপনা।
              </p>
            </div>

            {/* Key Points */}
            <div className="space-y-3 pt-2">
              {[
                'স্বয়ংক্রিয় হিসাব এবং রিপোর্ট',
                'তাৎক্ষণিক বিজ্ঞপ্তি এবং সতর্কতা',
                'সম্পূর্ণ স্বচ্ছতা এবং বিশ্বাস',
              ].map((point, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-muted-foreground">{point}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 group font-semibold"
              >
                আরও জানুন
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
