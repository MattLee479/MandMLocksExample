import { Lock, KeyRound, DoorOpen, Home, Building2, Wrench } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  { icon: Lock, title: "Emergency Lockouts", description: "Locked out of your home or business? We'll get you back in fast — day or night, 365 days a year." },
  { icon: KeyRound, title: "Lock Repairs", description: "Broken, stiff or faulty locks repaired quickly. We work with all major brands and mechanisms." },
  { icon: DoorOpen, title: "Lock Replacements", description: "Upgrade to high-security locks or replace old, worn-out mechanisms for total peace of mind." },
  { icon: Home, title: "uPVC & Door Repairs", description: "Door alignment, handle and mechanism repairs for uPVC, composite and timber doors." },
  { icon: Building2, title: "Landlord Services", description: "Tenant changeovers, master key systems, and ongoing property security management." },
  { icon: Wrench, title: "Double Glazing Repairs", description: "Misted units, broken hinges, faulty handles — we repair all common glazing faults." },
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-content">
        <div className="text-center mb-12 md:mb-16">
          <span className="eyebrow text-steel-blue mb-3 block">Our Services</span>
          <h2 className="font-heading font-bold text-[28px] md:text-[32px] tracking-[-0.015em] text-foreground">
            Everything You Need, One Call Away
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
              className="machined-panel machined-panel-hover p-6 md:p-8 group"
            >
              <div className="w-11 h-11 rounded-md bg-steel-blue/10 flex items-center justify-center mb-4 group-hover:bg-steel-blue/15 transition-colors">
                <service.icon className="h-5 w-5 text-steel-blue" />
              </div>
              <h3 className="font-heading font-bold text-lg text-foreground mb-2">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
