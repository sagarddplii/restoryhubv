import { useState, useEffect, useRef } from "react";
import { Smartphone, Watch, Headphones } from "lucide-react";

const ScrollAnimatedFeatures = () => {
  const [isVisible, setIsVisible] = useState(false);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentRef = featuresRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.3,
        rootMargin: "0px 0px -100px 0px"
      }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const features = [
    {
      icon: Smartphone,
      title: "Quality Tested",
      description: "Every device thoroughly inspected and certified",
      delay: "0ms"
    },
    {
      icon: Watch,
      title: "Warranty Included", 
      description: "Up to 12 months warranty on all products",
      delay: "200ms"
    },
    {
      icon: Headphones,
      title: "Best Prices",
      description: "Competitive pricing on premium Apple products", 
      delay: "400ms"
    }
  ];

  return (
    <div ref={featuresRef} className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
      {features.map((feature, index) => (
        <div
          key={index}
          className={`text-center p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50 hover-scale hover:shadow-lg transition-all duration-500 transform ${
            isVisible 
              ? 'translate-y-0 opacity-100' 
              : 'translate-y-8 opacity-0'
          }`}
          style={{
            transitionDelay: isVisible ? feature.delay : '0ms'
          }}
        >
          <div className="w-12 h-12 bg-restory-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <feature.icon className="w-6 h-6 text-restory-green" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
          <p className="text-sm text-muted-foreground">{feature.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ScrollAnimatedFeatures;