import { useState } from "react";
import { Search, Phone, Globe, Menu, X, ChevronDown } from "lucide-react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className=" shadow-xl border-b bg-white border-gray-100 sticky top-0 z-100">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <div>
              <div className="font-bold text-xl text-primary">Sineva</div>
              <div className="text-sm text-muted-foreground">BROKERAGE</div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#properties" className="text-gray-700 hover:text-primary transition-colors">
              Properties
            </a>
            <a href="#businesses" className="text-gray-700 hover:text-primary transition-colors">
              Businesses
            </a>
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-primary transition-colors">
                Services <ChevronDown className="ml-1 h-4 w-4" />
              </button>
            </div>
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-primary transition-colors">
                Agents <ChevronDown className="ml-1 h-4 w-4" />
              </button>
            </div>
            <a href="#franchise" className="text-gray-700 hover:text-primary transition-colors">
              Franchise with Us
            </a>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-600">
                <Search className="h-5 w-5" />
                <span className="text-sm">Search</span>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">⌘ K</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Globe className="h-4 w-4" />
                <span className="text-sm">EN</span>
                <ChevronDown className="h-3 w-3" />
              </div>
              <div className="flex items-center space-x-2 text-primary">
                <Phone className="h-4 w-4" />
                <span className="text-sm font-medium">+1 (555) 123-4567</span>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-primary transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-4">
            <nav className="flex flex-col space-y-4">
              <a href="#properties" className="text-gray-700 hover:text-primary transition-colors">
                Properties
              </a>
              <a href="#businesses" className="text-gray-700 hover:text-primary transition-colors">
                Businesses
              </a>
              <a href="#services" className="text-gray-700 hover:text-primary transition-colors">
                Services
              </a>
              <a href="#agents" className="text-gray-700 hover:text-primary transition-colors">
                Agents
              </a>
              <a href="#franchise" className="text-gray-700 hover:text-primary transition-colors">
                Franchise with Us
              </a>
              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-2 text-primary">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm font-medium">+1 (555) 123-4567</span>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;