import { Phone, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-locksmith.jpg";

const trustBadges = [
  "24/7 Emergency",
  "Family-Run",
  "25+ Years",
  "MLA Trained",
];

const Hero = () => {
  return (
    <section className="bg-off-white py-12 md:py-16 lg:py-24 relative overflow-hidden">
      <div className="container-content">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <span className="eyebrow text-steel-blue mb-3 md:mb-4 block">
              Emergency Locksmith — Malvern & Worcestershire
            </span>
            <h1 className="font-heading font-bold text-[32px] md:text-[44px] lg:text-[56px] leading-[1.08] tracking-[-0.025em] text-foreground mb-4 md:mb-5">
              Fast, Trusted Locksmith When You Need It Most
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground mb-6 md:mb-8 max-w-lg">
              Locked out? Need a repair or upgrade? M&M Lock Secure provides dependable 24/7 locksmith services across Malvern and the surrounding areas. Family-run, MLA trained, always local.
            </p>

            <div className="flex flex-wrap gap-3 mb-6 md:mb-8">
              <Button variant="amber" size="lg" asChild className="min-h-[48px] md:min-h-[52px]">
                <a href="tel:01684123456">
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </Button>
              <Button variant="outline-dark" size="lg" asChild className="min-h-[48px] md:min-h-[52px]">
                <a href="#quote">
                  <FileText className="h-5 w-5" />
                  Get a Quote
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center h-8 md:h-9 px-3 md:px-4 rounded-full bg-warm-stone text-xs md:text-sm font-semibold text-foreground border border-border"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
            className="relative order-first lg:order-last"
          >
            <div className="rounded-xl overflow-hidden shadow-panel-3 border border-border">
              <img
                src={heroImg}
                alt="Professional locksmith working on a high-security door lock"
                width={1024}
                height={1024}
                className="w-full h-auto object-cover aspect-[4/3] md:aspect-square lg:aspect-[4/5]"
              />
            </div>
            <div className="absolute -bottom-3 -left-3 md:-bottom-4 md:-left-4 bg-graphite text-primary-foreground rounded-lg p-3 md:p-4 shadow-panel-2 hidden sm:block">
              <p className="font-heading font-bold text-xl md:text-2xl text-signal-amber">25+</p>
              <p className="text-xs md:text-sm text-brushed-silver">Years of Service</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
