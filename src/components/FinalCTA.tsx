import { Phone, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const FinalCTA = () => {
  return (
    <section className="section-padding bg-graphite">
      <div className="container-content text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="font-heading font-bold text-[28px] md:text-[36px] tracking-[-0.02em] text-off-white mb-4">
            Need a Locksmith? We're Ready.
          </h2>
          <p className="text-brushed-silver text-lg mb-8 max-w-md mx-auto">
            Call us now for emergency help, or request a free no-obligation quote.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="amber" size="lg" asChild>
              <a href="tel:01684123456">
                <Phone className="h-5 w-5" />
                Call Now
              </a>
            </Button>
            <Button variant="outline" size="lg" className="border-off-white/20 text-off-white hover:bg-off-white/10" asChild>
              <a href="#quote">
                <FileText className="h-5 w-5" />
                Get a Quote
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
