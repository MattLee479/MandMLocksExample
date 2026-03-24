import { Phone, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#quote" },
];

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-off-white/95 backdrop-blur-sm border-b border-border">
      <div className="container-content flex items-center justify-between h-16 md:h-20 lg:h-[84px]">
        <a href="#" className="flex items-center gap-2">
          <img src={logo} alt="M & M Lock Secure" className="h-8 md:h-10 w-auto" />
          <span className="font-heading font-bold text-base md:text-lg text-foreground hidden sm:block">
            M&M Lock Secure
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a href="tel:01684123456" className="hidden md:flex items-center gap-2 text-foreground font-heading font-bold text-base">
            <Phone className="h-4 w-4 text-signal-amber" />
            01684 123 456
          </a>
          <Button variant="amber" size="sm" asChild className="hidden sm:inline-flex">
            <a href="#quote">Get a Quote</a>
          </Button>

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <button
                className="lg:hidden p-2 -mr-2 text-foreground min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px] bg-off-white">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <img src={logo} alt="M & M Lock Secure" className="h-8 w-auto" />
                  <span className="font-heading font-bold text-base text-foreground">
                    M&M Lock Secure
                  </span>
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 mt-6">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="py-3 px-3 text-base font-medium text-foreground rounded-md hover:bg-warm-stone transition-colors min-h-[44px] flex items-center"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-6 pt-6 border-t border-border space-y-4">
                <a href="tel:01684123456" className="flex items-center gap-3 px-3 py-3 text-foreground font-heading font-bold min-h-[44px]">
                  <Phone className="h-5 w-5 text-signal-amber" />
                  01684 123 456
                </a>
                <Button variant="amber" size="lg" asChild className="w-full">
                  <a href="#quote">Get a Quote</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
