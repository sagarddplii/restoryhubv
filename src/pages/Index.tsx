import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import AboutSection from "@/components/AboutSection";
import LocationSection from "@/components/LocationSection";
import WarrantyCheck from "@/components/WarrantyCheck";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

const Index = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <LocationSection />
      
      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">
                <span className="text-restory-green">Re</span>
                <span>Story</span>
              </div>
              <p className="text-background/80 text-sm">
                Premium pre-owned Apple products with warranty protection and expert support.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <div><a href="#about" className="text-background/80 hover:text-restory-green transition-colors">About Us</a></div>
                <div><a href="#location" className="text-background/80 hover:text-restory-green transition-colors">Store Location</a></div>
                <div className="flex items-center space-x-2">
                  <WarrantyCheck />
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-background/80">
                <div>info@restory.com</div>
                <div>+91 98445 51616</div>
                <div>Plot No # 5730, Congress Rd<br />Beside Hotel Masterchef, Ashraywadi<br />Maratha Colony, Tilakwadi, Belagavi</div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-background/20 mt-8 pt-8 text-center">
            <p className="text-background/60 text-sm">
              © 2024 ReStory. All rights reserved. | Opening Soon
            </p>
          </div>
        </div>
      </footer>

      {/* Enhanced Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-restory-green hover:bg-restory-green-dark text-primary-foreground rounded-full p-4 shadow-2xl animate-fade-in z-50 hover-scale btn-classic"
          size="sm"
        >
          <ArrowUp className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
};

export default Index;