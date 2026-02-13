import { FaYoutube, FaLinkedinIn, FaInstagram, FaTiktok } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="pt-16 pb-10">
      <div className="container mx-auto px-6">
        <div className="paper ink-border border rounded-[28px] p-8 sm:p-10">
          <div className="grid md:grid-cols-4 gap-10 mb-10">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-[14px] bg-[hsl(44_78%_84%)] ink-border border flex items-center justify-center"
                  data-testid="img-footer-mark"
                >
                  <span className="font-heading font-bold text-primary text-base">F</span>
                </div>
                <span className="font-heading font-bold text-lg text-foreground" data-testid="text-footer-brand">
                  Finance Lab
                </span>
              </div>
              <p className="text-sm text-foreground/70 leading-relaxed mb-6" data-testid="text-footer-tagline">
                Empowering financial teams with intelligent automation and conversational interfaces.
              </p>
              
              <div className="flex items-center gap-3">
                <a 
                  href="#" 
                  className="w-8 h-8 rounded-lg bg-background/50 ink-border border flex items-center justify-center text-foreground/70 hover:text-[#FF0000] hover:bg-white transition-all hover:-translate-y-0.5"
                  aria-label="YouTube"
                >
                  <FaYoutube size={16} />
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 rounded-lg bg-background/50 ink-border border flex items-center justify-center text-foreground/70 hover:text-[#0077B5] hover:bg-white transition-all hover:-translate-y-0.5"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn size={16} />
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 rounded-lg bg-background/50 ink-border border flex items-center justify-center text-foreground/70 hover:text-[#E4405F] hover:bg-white transition-all hover:-translate-y-0.5"
                  aria-label="Instagram"
                >
                  <FaInstagram size={16} />
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 rounded-lg bg-background/50 ink-border border flex items-center justify-center text-foreground/70 hover:text-[#000000] hover:bg-white transition-all hover:-translate-y-0.5"
                  aria-label="TikTok"
                >
                  <FaTiktok size={14} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-heading font-bold text-foreground mb-4" data-testid="text-footer-platform">
                Platform
              </h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-integration">
                    Integration
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-security">
                    Security
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-pricing">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-api-docs">
                    API Documentation
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-foreground mb-4" data-testid="text-footer-company">
                Company
              </h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-about">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-careers">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-blog">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-contact">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-foreground mb-4" data-testid="text-footer-legal">
                Legal
              </h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-privacy">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-terms">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t ink-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-foreground/60">
            <p data-testid="text-footer-copyright">
              &copy; {new Date().getFullYear()} Finance Lab Technologies Inc. All rights reserved.
            </p>
            <div className="flex gap-4" data-testid="text-footer-locations">
              <span>New York</span>
              <span>London</span>
              <span>Singapore</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}