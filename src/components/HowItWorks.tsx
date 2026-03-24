import { Phone, ClipboardList, Wrench, ThumbsUp } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  { icon: Phone, step: "01", title: "Call or Request a Quote", description: "Reach us 24/7 by phone, or use our quick quote form to describe your issue." },
  { icon: ClipboardList, step: "02", title: "We Assess & Advise", description: "We'll discuss your situation, give you a clear price, and arrange a time that works." },
  { icon: Wrench, step: "03", title: "Fast, Expert Service", description: "Our trained locksmith arrives promptly and completes the work to the highest standard." },
  { icon: ThumbsUp, step: "04", title: "Job Done, Guaranteed", description: "You're back in and secure. All work guaranteed with no hidden costs." },
];

const HowItWorks = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-content">
        <div className="text-center mb-12 md:mb-16">
          <span className="eyebrow text-steel-blue mb-3 block">How It Works</span>
          <h2 className="font-heading font-bold text-[28px] md:text-[32px] tracking-[-0.015em] text-foreground">
            Simple, Stress-Free Process
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.35 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-graphite flex items-center justify-center mx-auto mb-4">
                <s.icon className="h-6 w-6 text-signal-amber" />
              </div>
              <span className="font-accent text-xs font-semibold text-steel-blue tracking-wider">{s.step}</span>
              <h3 className="font-heading font-bold text-base text-foreground mt-1 mb-2">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
