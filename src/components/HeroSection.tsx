import { Button } from "@/components/ui/button";
import { Smartphone, Laptop, Headphones, Watch } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Enhanced Background with Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-restory-tech to-restory-green-light"></div>
      <div className="absolute inset-0" style={{ background: 'var(--gradient-hero-overlay)' }}></div>
      
      {/* Animated Background Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-restory-green/30 float" style={{ animationDelay: "0s" }}>
          <Smartphone size={40} />
        </div>
        <div className="absolute top-40 right-20 text-restory-green/30 float" style={{ animationDelay: "1s" }}>
          <Laptop size={48} />
        </div>
        <div className="absolute bottom-40 left-20 text-restory-green/30 float" style={{ animationDelay: "2s" }}>
          <Headphones size={44} />
        </div>
        <div className="absolute bottom-20 right-10 text-restory-green/30 float" style={{ animationDelay: "1.5s" }}>
          <Watch size={36} />
        </div>
        <div className="absolute top-1/2 left-1/4 text-restory-green/15 float" style={{ animationDelay: "0.5s" }}>
          <Smartphone size={32} />
        </div>
        <div className="absolute top-1/3 right-1/3 text-restory-green/15 float" style={{ animationDelay: "2.5s" }}>
          <Laptop size={40} />
        </div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10 pt-20">
        <div className="max-w-4xl mx-auto">
          {/* Enhanced Logo */}
          <div className="mb-12 slide-in-up">
            <h1 className="font-bold mb-6 tracking-tight">
              <span className="text-restory-green inline-block hover-scale text-shimmer">
                Re
              </span>
              <span className="text-foreground inline-block hover-scale">
                Story
              </span>
            </h1>
          </div>

          {/* Coming Soon Message */}
          <div className="mb-16 fade-in-delay-100">
            <h2 className="font-semibold text-foreground mb-6">
              Coming Soon
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Your trusted destination for premium pre-owned Apple products. 
              Quality, reliability, and great value - all backed by our warranty promise.
            </p>
          </div>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center fade-in-delay-200">
            <Button 
              size="lg" 
              className="bg-restory-green hover:bg-restory-green-dark text-primary-foreground px-10 py-4 text-lg pulse-glow btn-classic rounded-lg shadow-lg"
            >
              Notify Me When Ready
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-restory-green text-restory-green hover:bg-restory-green hover:text-primary-foreground px-10 py-4 text-lg hover-scale rounded-lg backdrop-blur-sm"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;