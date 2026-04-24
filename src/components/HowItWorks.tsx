import { Card } from '@/components/ui/card';
import { Utensils, DollarSign, Bell, ChartBar as BarChart3 } from 'lucide-react';

const steps = [
  {
    number: 1,
    icon: Utensils,
    title: 'মিল ট্র্যাকিং',
    description: 'প্রতিটি খাবার আমাদের সিস্টেমে রেজিস্টার করুন',
  },
  {
    number: 2,
    icon: DollarSign,
    title: 'খরচ ইনপুট',
    description: 'মাসিক খরচের বিবরণ যোগ করুন',
  },
  {
    number: 3,
    icon: Bell,
    title: 'নোটিফিকেশন',
    description: 'গুরুত্বপূর্ণ আপডেট পান তাৎক্ষণিক',
  },
  {
    number: 4,
    icon: BarChart3,
    title: 'মাসিক রিপোর্ট',
    description: 'স্বয়ংক্রিয় বিশ্লেষণ এবং রিপোর্ট পান',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-16 sm:py-24 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            <span className="text-primary">iMES</span> কীভাবে কাজ করে
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            মাত্র চার ধাপে সম্পূর্ণ মেস ম্যানেজমেন্ট সেটআপ করুন
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connection Lines - Desktop Only */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent -z-10" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative group">
                {/* Step Card */}
                <Card className="p-6 border-border bg-card hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 -left-4">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground font-bold text-lg border-4 border-background">
                      {step.number}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10 text-accent mb-4 mt-2">
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-grow">{step.description}</p>
                </Card>

                {/* Arrow - Desktop Only */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <div className="text-primary/30 text-2xl">→</div>
                  </div>
                )}

                {/* Mobile Step Indicator */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-2">
                    <div className="text-primary/30 text-2xl">↓</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-12 sm:mt-16 text-center">
          <p className="text-lg text-muted-foreground mb-4">
            প্রতিটি ধাপ স্বয়ংক্রিয় এবং ব্যবহারকারী-বান্ধব
          </p>
        </div>
      </div>
    </section>
  );
}
