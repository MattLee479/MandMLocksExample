import { useState } from "react";
import { Send } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const issueTypes = [
  "Locked Out",
  "Lock Repair",
  "Replace Lock",
  "Door Issue",
  "Window / Glazing",
  "Landlord Enquiry",
];

const QuoteForm = () => {
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);

  return (
    <section id="quote" className="section-padding bg-warm-stone">
      <div className="container-content">
        <div className="max-w-[560px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-center mb-8 md:mb-10">
              <span className="eyebrow text-steel-blue mb-3 block">Get in Touch</span>
              <h2 className="font-heading font-bold text-[28px] md:text-[32px] tracking-[-0.015em] text-foreground">
                Request a Quote
              </h2>
              <p className="text-muted-foreground mt-3 text-base">
                Tell us what you need and we'll get back to you quickly.
              </p>
            </div>

            <div className="machined-panel p-5 md:p-8">
              <label className="block text-sm font-semibold text-foreground mb-2">What do you need help with?</label>
              <div className="flex flex-wrap gap-2 mb-5 md:mb-6">
                {issueTypes.map((issue) => (
                  <button
                    key={issue}
                    onClick={() => setSelectedIssue(issue)}
                    className={`h-10 md:h-9 px-4 rounded-full text-sm font-semibold border transition-all duration-150 min-w-[44px] ${
                      selectedIssue === issue
                        ? "bg-steel-blue text-off-white border-steel-blue"
                        : "bg-transparent text-foreground border-border hover:border-steel-blue/50"
                    }`}
                  >
                    {issue}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Your Name</label>
                  <input
                    type="text"
                    className="w-full h-12 md:h-[52px] px-4 rounded-md border border-border bg-off-white text-foreground text-base placeholder:text-muted-foreground focus:border-steel-blue focus:ring-2 focus:ring-steel-blue/20 outline-none transition-all"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full h-12 md:h-[52px] px-4 rounded-md border border-border bg-off-white text-foreground text-base placeholder:text-muted-foreground focus:border-steel-blue focus:ring-2 focus:ring-steel-blue/20 outline-none transition-all"
                    placeholder="07xxx xxx xxx"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Tell us more (optional)</label>
                  <textarea
                    className="w-full min-h-[120px] md:min-h-[140px] p-4 rounded-md border border-border bg-off-white text-foreground text-base placeholder:text-muted-foreground focus:border-steel-blue focus:ring-2 focus:ring-steel-blue/20 outline-none transition-all resize-y"
                    placeholder="Describe your issue or what you need..."
                  />
                </div>
              </div>

              <Button variant="amber" size="lg" className="w-full mt-5 md:mt-6 min-h-[48px]">
                <Send className="h-5 w-5" />
                Send Request
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default QuoteForm;
