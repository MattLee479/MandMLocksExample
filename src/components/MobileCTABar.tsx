import { Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const MobileCTABar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-graphite/95 backdrop-blur-sm border-t border-off-white/10 px-4 py-3 safe-area-bottom">
      <div className="flex gap-3">
        <Button variant="amber" size="lg" asChild className="flex-1 h-12 text-base">
          <a href="tel:01684123456">
            <Phone className="h-5 w-5" />
            Call Now
          </a>
        </Button>
        <Button variant="outline" size="lg" asChild className="flex-1 h-12 text-base border-off-white/20 text-off-white hover:bg-off-white/10">
          <a href="#quote">
            <FileText className="h-5 w-5" />
            Get a Quote
          </a>
        </Button>
      </div>
    </div>
  );
};

export default MobileCTABar;
