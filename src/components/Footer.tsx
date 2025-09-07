import { Building, Phone, Mail, MapPin, Globe } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const Footer = () => {
  const services = [
    "Business Brokerage",
    "Commercial Real Estate", 
    "Residential Properties",
    "International Services",
    "Concierge Services"
  ];

  const forAgents = [
    "Join Our Team",
    "Commission Structure",
    "Agent Packages",
    "Training Programs",
    "Agent Resources"
  ];

  const company = [
    "About Grupo Sineva",
    "Leadership Team", 
    "Global Presence",
    "Careers",
    "Press & Media"
  ];

  const support = [
    "Contact Us",
    "Help Center",
    "Legal Documents", 
    "Privacy Policy",
    "Terms of Service"
  ];

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-sineva-orange rounded-lg flex items-center justify-center">
                <Building className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="font-bold text-xl">Sineva</div>
                <div className="text-sm text-green-200">BROKERAGE</div>
              </div>
            </div>
            
            <p className="text-green-100 mb-6 leading-relaxed">
              World-class real estate brokerage by Grupo Sineva. Connecting opportunities across US, Canada, and Latin America with unmatched expertise and international reach.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-green-100">
                <MapPin className="h-4 w-4 text-sineva-orange" />
                <span>Houston, Texas, USA</span>
              </div>
              <div className="flex items-center space-x-3 text-green-100">
                <Phone className="h-4 w-4 text-sineva-orange" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-green-100">
                <Mail className="h-4 w-4 text-sineva-orange" />
                <span>info@sinevabrokeragre.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sineva-orange font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#" className="text-green-100 hover:text-white transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* For Agents */}
          <div>
            <h3 className="text-sineva-orange font-semibold mb-4">For Agents</h3>
            <ul className="space-y-3">
              {forAgents.map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-green-100 hover:text-white transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h3 className="text-sineva-orange font-semibold mb-4">Company</h3>
            <ul className="space-y-3 mb-6">
              {company.map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-green-100 hover:text-white transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="text-sineva-orange font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              {support.map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-green-100 hover:text-white transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-green-700 pt-8 mb-8">
          <div className="max-w-2xl">
            <h3 className="text-xl font-semibold mb-4">Stay Updated</h3>
            <p className="text-green-100 mb-6">
              Get the latest property opportunities and updates
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
              <Input 
                placeholder="Enter your email"
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-green-200"
              />
              <Button className="btn-sineva-orange">
                Subscribe
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Button className="btn-sineva-orange">
                Get Started
              </Button>
              <Button variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
                <Mail className="h-4 w-4 mr-2" />
                Sign In
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-700 pt-8 flex flex-col lg:flex-row items-center justify-between">
          <div className="text-green-200 text-sm mb-4 lg:mb-0">
            © 2024 Sineva Brokerage by Grupo Sineva. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-2 text-green-200 text-sm">
            <Globe className="h-4 w-4 text-sineva-orange" />
            <span>Serving US • Canada • Latin America</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;