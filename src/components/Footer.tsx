import { Phone, Mail, Clock } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-graphite border-t border-off-white/10 pt-12 md:pt-16 pb-24 md:pb-8">
      <div className="container-content">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-10 md:mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="M & M Lock Secure" className="h-8 w-auto brightness-0 invert" />
              <span className="font-heading font-bold text-off-white">M&M Lock Secure</span>
            </div>
            <p className="text-sm text-brushed-silver leading-relaxed">
              Family-run locksmith serving Malvern and Worcestershire for over 25 years. MLA trained, dependable, always local.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-off-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-brushed-silver">
              <li>Emergency Lockouts</li>
              <li>Lock Repairs & Replacements</li>
              <li>uPVC & Door Repairs</li>
              <li>Landlord Services</li>
              <li>Double Glazing Repairs</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-off-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-brushed-silver">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-signal-amber shrink-0" />
                <a href="tel:01684123456" className="hover:text-off-white transition-colors">01684 123 456</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-signal-amber shrink-0" />
                <span className="break-all">info@mandmlocksecure.co.uk</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-signal-amber shrink-0" />
                24/7 Emergency Service
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-off-white mb-4">Service Area</h4>
            <p className="text-sm text-brushed-silver leading-relaxed">
              Great Malvern, Malvern Link, Upton upon Severn, Ledbury, Worcester, Pershore, Tewkesbury and surrounding areas.
            </p>
          </div>
        </div>

        <div className="border-t border-off-white/10 pt-6 text-center">
          <p className="text-xs text-brushed-silver/60">
            © {new Date().getFullYear()} M & M Lock Secure Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
