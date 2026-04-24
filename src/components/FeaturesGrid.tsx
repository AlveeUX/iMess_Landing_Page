import { Card } from '@/components/ui/card';
import { Utensils, BookOpen, DollarSign, Bell, TrendingUp, ChartBar as BarChart3, Users, ChartPie as PieChart } from 'lucide-react';

const features = [
  {
    icon: Utensils,
    title: 'মিল ট্র্যাকিং',
    description: 'প্রতিটি খাবার ট্র্যাক করুন সহজেই',
  },
  {
    icon: BookOpen,
    title: 'ডিজিটাল বুকিং',
    description: 'অনলাইনে খাবার বুক করুন',
  },
  {
    icon: DollarSign,
    title: 'খরচ ম্যানেজমেন্ট',
    description: 'প্রতিটি খরচ নিয়ন্ত্রণে রাখুন',
  },
  {
    icon: Bell,
    title: 'স্মার্ট নোটিফিকেশন',
    description: 'গুরুত্বপূর্ণ আপডেট পান সাথে সাথে',
  },
  {
    icon: TrendingUp,
    title: 'লাইভ মিল রেট',
    description: 'বর্তমান খাবারের দাম জানুন লাইভে',
  },
  {
    icon: BarChart3,
    title: 'মাসিক রিপোর্ট',
    description: 'বিস্তারিত মাসিক বিশ্লেষণ পান',
  },
  {
    icon: Users,
    title: 'ইউজার ট্র্যাকিং',
    description: 'সকল সদস্যের হিসাব আলাদা করুন',
  },
  {
    icon: PieChart,
    title: 'ডাটা অ্যানালিটিক্স',
    description: 'গভীর অন্তর্দৃষ্টি এবং পূর্বাভাস',
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="relative py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            মেস চালানোর জন্য আপনার যা যা প্রয়োজন
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            সম্পূর্ণ মেস ম্যানেজমেন্ট সিস্টেম এক জায়গায়
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="relative group overflow-hidden p-6 border-border bg-card hover:shadow-md transition-all duration-300 hover:border-primary/50"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/15 text-primary mb-4 group-hover:bg-primary/25 group-hover:scale-110 transition-all">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
