import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white transition-transform group-hover:scale-105">
                <Leaf className="h-4 w-4" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-foreground">
                AgriMove
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Moving farmers forward by providing free, reliable transportation to markets across Ghana.
            </p>
            <div className="flex gap-3">
              <a href="#" className="h-10 w-10 rounded-full border border-border/60 flex items-center justify-center text-foreground hover:bg-secondary transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full border border-border/60 flex items-center justify-center text-foreground hover:bg-secondary transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full border border-border/60 flex items-center justify-center text-foreground hover:bg-secondary transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:ml-auto">
            <h4 className="font-bold text-foreground mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About Us</Link></li>
              <li><Link href="/how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">How It Works</Link></li>
              <li><Link href="/impact" className="text-muted-foreground hover:text-foreground transition-colors">Our Impact</Link></li>
              <li><Link href="/get-involved" className="text-muted-foreground hover:text-foreground transition-colors">Get Involved</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 lg:ml-auto">
            <h4 className="font-bold text-foreground mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 text-foreground shrink-0" />
                <span>12 Independence Ave, Ridge, Accra, Ghana</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="h-5 w-5 text-foreground shrink-0" />
                <span>+233 20 000 0000</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="h-5 w-5 text-foreground shrink-0" />
                <span>hello@agrimoveghana.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} AgriMove Ghana. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
