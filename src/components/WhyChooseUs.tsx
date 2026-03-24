import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  { title: "Family-Run & Local", description: "Based in Malvern, we treat every job personally. No call centres, no strangers — just reliable, local professionals." },
  { title: "25+ Years Experience", description: "Founded by Mark Morgan, M&M Lock Secure brings decades of hands-on locksmith expertise to every job." },
  { title: "MLA Trained & Vetted", description: "Master Locksmith Association trained, fully insured, and DBS checked for your total peace of mind." },
  { title: "No Hidden Charges", description: "Transparent pricing with no call-out surprises. We quote before we start, every time." },
  { title: "Rapid Response Times", description: "Most local calls attended within 30 minutes. When you're locked out, speed matters." },
  { title: "Guaranteed Workmanship", description: "All work fully guaranteed. We stand behind every repair, replacement and installation." },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="section-padding bg-warm-stone">
      <div className="container-content">
        <div className="text-center mb-12 md:mb-16">
          <span className="eyebrow text-steel-blue mb-3 block">Why Choose Us</span>
          <h2 className="font-heading font-bold text-[28px] md:text-[32px] tracking-[-0.015em] text-foreground">
            Trusted by Homeowners & Landlords
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
              className="flex gap-4"
            >
              <CheckCircle className="h-6 w-6 text-success-green shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading font-bold text-base text-foreground mb-1">{reason.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
