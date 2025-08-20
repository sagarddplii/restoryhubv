import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useActiveSection } from "@/hooks/use-active-section";
import { useNavigate } from "react-router-dom";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useActiveSection();
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 w-full bg-background/90 backdrop-blur-lg border-b border-border z-[100] shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="text-3xl font-bold tracking-tight">
              <span className="text-restory-green">Re</span>
              <span className="text-foreground">Story</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#about" 
              className={`transition-colors ${
                activeSection === 'about' 
                  ? 'text-restory-green font-semibold' 
                  : 'text-foreground hover:text-restory-green'
              }`}
            >
              About
            </a>
            <a 
              href="#location" 
              className={`transition-colors ${
                activeSection === 'location' 
                  ? 'text-restory-green font-semibold' 
                  : 'text-foreground hover:text-restory-green'
              }`}
            >
              Location
            </a>
            <Button 
              variant="outline" 
              className="border-restory-green text-restory-green hover:bg-restory-green hover:text-primary-foreground"
              onClick={() => navigate('/warranty-check')}
            >
              Warranty Check
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-background border-t">
              <a
                href="#about"
                className={`block px-3 py-2 transition-colors ${
                  activeSection === 'about' 
                    ? 'text-restory-green font-semibold bg-restory-green/10' 
                    : 'text-foreground hover:text-restory-green'
                }`}
                onClick={() => setIsOpen(false)}
              >
                About
              </a>
              <a
                href="#location"
                className={`block px-3 py-2 transition-colors ${
                  activeSection === 'location' 
                    ? 'text-restory-green font-semibold bg-restory-green/10' 
                    : 'text-foreground hover:text-restory-green'
                }`}
                onClick={() => setIsOpen(false)}
              >
                Location
              </a>
              <div className="px-3 py-2">
                <Button 
                  variant="outline" 
                  className="w-full border-restory-green text-restory-green hover:bg-restory-green hover:text-primary-foreground"
                  onClick={() => {
                    navigate('/warranty-check');
                    setIsOpen(false);
                  }}
                >
                  Warranty Check
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;