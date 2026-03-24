import { Shield, Clock, MapPin, Users } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { icon: Clock, value: "24/7", label: "Emergency Response" },
  { icon: Shield, value: "MLA", label: "Approved & Trained" },
  { icon: Users, value: "25+", label: "Years Experience" },
  { icon: MapPin, value: "Local", label: "Malvern Based" },
];

const TrustBand = () => {
  return (
    <section className="bg-graphite section-padding-dense">
      <div className="container-content">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.35 }}
              className="text-center"
            >
              <stat.icon className="h-6 w-6 text-signal-amber mx-auto mb-3" />
              <p className="font-heading font-bold text-2xl md:text-3xl text-off-white">{stat.value}</p>
              <p className="text-sm text-brushed-silver mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBand;
