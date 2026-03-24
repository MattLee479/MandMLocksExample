import { MapPin } from "lucide-react";
import { motion } from "framer-motion";

const areas = [
  "Great Malvern", "Malvern Link", "Malvern Wells", "Upton upon Severn",
  "Ledbury", "Colwall", "Pershore", "Tewkesbury",
  "Worcester", "Droitwich", "Evesham", "Bromyard",
];

const CoverageArea = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-content">
        <div className="text-center mb-12 md:mb-16">
          <span className="eyebrow text-steel-blue mb-3 block">Coverage Area</span>
          <h2 className="font-heading font-bold text-[28px] md:text-[32px] tracking-[-0.015em] text-foreground">
            Serving Malvern & Worcestershire
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
            Based in Malvern with fast response across the region. Most local calls attended within 30 minutes.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="machined-panel p-6 md:p-10"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {areas.map((area) => (
              <div key={area} className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-steel-blue shrink-0" />
                <span className="text-sm font-medium text-foreground">{area}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoverageArea;
