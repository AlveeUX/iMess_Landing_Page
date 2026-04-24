import { Card } from '@/components/ui/card';
import { CircleAlert as AlertCircle, Clock, MessageSquareWarning, TrendingDown } from 'lucide-react';

const problems = [
  {
    icon: AlertCircle,
    title: 'হিসাব ভুল',
    description: 'ম্যানুয়াল হিসাবে ভুল হয় এবং বিরোধ তৈরি হয়',
  },
  {
    icon: Clock,
    title: 'সময় নষ্ট',
    description: 'প্রতিদিন অনেক সময় খরচ হয় হিসাব রাখতে',
  },
  {
    icon: MessageSquareWarning,
    title: 'যোগাযোগ সমস্যা',
    description: 'সবাই একই তথ্য জানে না, বিভ্রান্তি হয়',
  },
  {
    icon: TrendingDown,
    title: 'বাজেট ঝামেলা',
    description: 'খরচ কতটা বেড়েছে তা জানা কঠিন',
  },
];

export function ProblemSection() {
  return (
    <section className="relative py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            এখনও কি মেস <span className="text-destructive">ম্যানুয়ালি</span> পরিচালনা করছেন?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            ঐতিহ্যবাহী পদ্ধতিতে এই সমস্যাগুলো সাধারণ
          </p>
        </div>

        {/* Problem Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <Card
                key={index}
                className="relative group overflow-hidden p-6 border-border bg-card hover:shadow-lg transition-all duration-300 hover:border-destructive/30"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-destructive/10 text-destructive mb-4 group-hover:bg-destructive/20 transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{problem.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{problem.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
