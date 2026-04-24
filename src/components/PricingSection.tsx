import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'বেসিক',
    price: '০',
    period: 'মাস',
    description: 'ছোট মেসের জন্য পারফেক্ট',
    features: [
      'মৌলিক মিল ট্র্যাকিং',
      '৫ জন পর্যন্ত সদস্য',
      'সাধারণ রিপোর্ট',
      'ইমেইল সাপোর্ট',
    ],
    highlighted: false,
    cta: 'এখনই শুরু করুন',
  },
  {
    name: 'প্রিমিয়াম',
    price: '১৯৯',
    period: 'মাস',
    description: 'বড় মেসের জন্য সেরা',
    features: [
      'সম্পূর্ণ মিল ট্র্যাকিং সিস্টেম',
      'সীমাহীন সদস্য',
      'উন্নত অ্যানালিটিক্স এবং রিপোর্ট',
      'অগ্রাধিকার সহায়তা',
      'কাস্টম নোটিফিকেশন',
      'API অ্যাক্সেস',
    ],
    highlighted: true,
    cta: 'এখনই আপগ্রেড করুন',
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            স্মার্ট মেস, <span className="text-primary">স্মার্ট প্ল্যান</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            আপনার মেসের জন্য উপযুক্ত প্ল্যান বেছে নিন
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-6 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative overflow-hidden transition-all duration-300 ${
                plan.highlighted
                  ? 'border-primary/50 bg-gradient-to-br from-primary/5 to-accent/5 shadow-lg md:scale-105'
                  : 'border-border bg-card hover:shadow-md'
              }`}
            >
              {/* Badge for Popular */}
              {plan.highlighted && (
                <div className="absolute top-0 right-0">
                  <Badge className="rounded-none rounded-bl-lg bg-primary text-primary-foreground text-xs px-3 py-1">
                    জনপ্রিয়
                  </Badge>
                </div>
              )}

              <div className="p-8">
                {/* Plan Name */}
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-foreground">৳{plan.price}</span>
                    <span className="text-muted-foreground">/ {plan.period}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  size="lg"
                  className={`w-full font-semibold mb-8 ${
                    plan.highlighted
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'border-border bg-background text-foreground hover:bg-muted'
                  }`}
                  variant={plan.highlighted ? 'default' : 'outline'}
                >
                  {plan.cta}
                </Button>

                {/* Features List */}
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                    এতে যা আছে
                  </p>
                  {plan.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            সকল প্ল্যানে ৩০ দিনের বিনামূল্যে ট্রায়াল অন্তর্ভুক্ত
          </p>
        </div>
      </div>
    </section>
  );
}
