import { Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-16 border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-display text-2xl font-semibold text-foreground mb-2">ENVISION</h3>
            <p className="font-body text-xs text-muted-foreground leading-relaxed">
              Architects & Interior Designers
              <br />Nashik, Maharashtra
            </p>
          </div>
          <div>
            <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary mb-3">Services</p>
            <ul className="space-y-2">
              {["Architectural Planning", "Structural Designing", "Interior Designing", "Plan Sanctioning"].map((s) => (
                <li key={s} className="font-body text-sm text-muted-foreground">{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-body text-[10px] tracking-[0.2em] uppercase text-primary mb-3">Contact</p>
            <div className="space-y-3">
              <a href="tel:08779261628" className="flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-3.5 h-3.5" /> 087792 61628
              </a>
              <p className="flex items-start gap-2 font-body text-sm text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                Shop No 4, Sancheti Heights, Canada Corner, Nashik 422002
              </p>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-muted-foreground">
            © {new Date().getFullYear()} Envision Architects and Interior Designers. All rights reserved.
          </p>
          <p className="font-body text-[10px] text-muted-foreground tracking-wide">
            Architectural Designer in Nashik, Maharashtra
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
