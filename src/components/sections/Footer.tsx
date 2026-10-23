import { Logo } from "@/components/Logo";

const LINKS = [
  { label: "ফিচার", href: "#features" },
  { label: "কীভাবে কাজ করে", href: "#how-it-works" },
  { label: "প্রশ্নোত্তর", href: "#faq" },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
        <Logo />
        <p className="text-sm text-muted-foreground">
          মেসপাইলট — একটাই খাতা, সবাই একই সংখ্যা দেখে।
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-6">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-xs text-muted-foreground">
          © ২০২৬ মেসপাইলট। সব জায়গার মেসের জন্য তৈরি।
        </p>
      </div>
    </footer>
  );
}
