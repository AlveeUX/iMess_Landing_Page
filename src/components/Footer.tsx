import { MessageCircle, Share2, MessageCircleMore, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: 'ফিচার', href: '#features' },
    { label: 'মূল্য নির্ধারণ', href: '#pricing' },
    { label: 'যোগাযোগ', href: '#contact' },
  ];

  const socials = [
    { icon: Share2, href: '#', label: 'Share' },
    { icon: MessageCircle, href: '#', label: 'Message' },
    { icon: MessageCircleMore, href: '#', label: 'Contact' },
    { icon: Heart, href: '#', label: 'Support' },
  ];

  return (
    <footer id="contact" className="relative border-t border-border bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid gap-12 md:grid-cols-4 sm:grid-cols-2">
          {/* Brand Column */}
          <div className="md:col-span-2 sm:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
                <span className="text-sm font-bold text-primary-foreground">iM</span>
              </div>
              <span className="text-xl font-bold text-foreground">iMES</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              স্মার্ট মেস ম্যানেজমেন্ট সিস্টেম। আপনার মেসের সম্পূর্ণ ডিজিটাল সমাধান এক প্ল্যাটফর্মে।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">নেভিগেশন</h4>
            <div className="space-y-3">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">সোশ্যাল</h4>
            <div className="flex gap-4">
              {socials.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground text-center sm:text-left">
              &copy; {currentYear} iMES। সকল অধিকার সংরক্ষিত।
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                গোপনীয়তা নীতি
              </a>
              <a
                href="#"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                সেবার শর্তাবলী
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
