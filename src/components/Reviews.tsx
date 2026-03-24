import { Star } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  { name: "Sarah T.", location: "Great Malvern", text: "Locked out at 11pm with my kids inside. Mark arrived in 20 minutes and had us back in safely. Absolutely brilliant service.", rating: 5 },
  { name: "James P.", location: "Malvern Link", text: "Had all the locks changed on a rental property. Professional, tidy, and great value. Highly recommended for landlords.", rating: 5 },
  { name: "Helen R.", location: "Upton upon Severn", text: "Fixed our jammed patio door lock the same day we called. Friendly, honest, and clearly knows his stuff. Will use again.", rating: 5 },
  { name: "David K.", location: "Ledbury", text: "Mark upgraded our front door lock to an anti-snap cylinder. Quick job, explained everything clearly. Very reasonable price.", rating: 5 },
];

const Reviews = () => {
  return (
    <section id="reviews" className="section-padding bg-forest-slate">
      <div className="container-content">
        <div className="text-center mb-12 md:mb-16">
          <span className="eyebrow text-signal-amber mb-3 block">Customer Reviews</span>
          <h2 className="font-heading font-bold text-[28px] md:text-[32px] tracking-[-0.015em] text-off-white">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 md:gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.35 }}
              className="bg-off-white/5 backdrop-blur-sm border border-off-white/10 rounded-lg p-6"
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-signal-amber text-signal-amber" />
                ))}
              </div>
              <p className="text-off-white/90 text-sm leading-relaxed mb-4">"{review.text}"</p>
              <div>
                <p className="font-heading font-semibold text-sm text-off-white">{review.name}</p>
                <p className="text-xs text-brushed-silver">{review.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
