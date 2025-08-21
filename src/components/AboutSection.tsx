import { Card, CardContent } from "@/components/ui/card";
import { Shield, Award, Users, Zap, Apple, Heart, CheckCircle } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Shield,
      title: "Trusted Quality",
      description: "Every Apple device goes through rigorous testing and quality assurance processes to ensure optimal performance."
    },
    {
      icon: Award,
      title: "Certified Pre-Owned",
      description: "Our certification process guarantees that each product meets Apple's original specifications and quality standards."
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Our experienced technicians and customer service team provide professional support throughout your journey."
    },
    {
      icon: Zap,
      title: "Fast Service",
      description: "Quick processing, fast delivery, and immediate warranty activation for your peace of mind."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-restory-tech">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About <span className="text-restory-green">ReStory</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At ReStory, we believe every Apple device has a story to tell. We give premium pre-owned 
            Apple products a new chapter, connecting them with users who appreciate quality and value. 
            Our mission is to make cutting-edge technology accessible while promoting sustainability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-restory-green/30 transition-all duration-300 hover-scale group"
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-restory-green/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-restory-green/20 transition-colors">
                  <feature.icon className="w-8 h-8 text-restory-green" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* New Pre-Owned Explanation Section */}
        <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-border/50 mb-16">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-restory-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Apple className="w-10 h-10 text-restory-green" />
            </div>
            <h3 className="text-3xl font-bold text-foreground mb-4">
              What Makes Our Pre-Owned Devices Special?
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We specialize in authentic pre-owned Apple devices that come directly from previous owners, 
              not from factory refurbishment or repair centers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-restory-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-restory-green" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Direct from Users</h4>
                  <p className="text-muted-foreground">
                    Our devices come directly from previous owners who have taken care of their Apple products. 
                    These are not factory-repaired or refurbished units, but genuine pre-owned devices with real usage history.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-restory-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-restory-green" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Quality Verified</h4>
                  <p className="text-muted-foreground">
                    Each device undergoes comprehensive testing by our expert technicians to ensure it meets 
                    our high quality standards and functions perfectly.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-restory-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-restory-green" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Warranty Protected</h4>
                  <p className="text-muted-foreground">
                    All our pre-owned devices come with warranty protection, giving you peace of mind 
                    and confidence in your purchase.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-restory-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-restory-green" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Authentic Apple Experience</h4>
                  <p className="text-muted-foreground">
                    Experience the same premium Apple quality and performance at a fraction of the cost. 
                    Our devices maintain their original Apple specifications and capabilities.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-restory-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-restory-green" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Trusted by Thousands</h4>
                  <p className="text-muted-foreground">
                    Join thousands of satisfied customers who have chosen ReStory for their pre-owned 
                    Apple devices. Our reputation is built on trust and quality.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-restory-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-restory-green" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Sustainable Choice</h4>
                  <p className="text-muted-foreground">
                    By choosing pre-owned devices, you're making an environmentally conscious decision 
                    that reduces electronic waste and promotes sustainability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-border/50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-6">
                Why Choose ReStory?
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-restory-green rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Unmatched Quality:</strong> Each device undergoes comprehensive testing and quality verification
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-restory-green rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Warranty Protection:</strong> Up to 12 months warranty on all products for your peace of mind
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-restory-green rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Sustainable Choice:</strong> Reduce electronic waste by choosing pre-owned technology
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-restory-green rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Expert Support:</strong> Dedicated customer service and technical support team
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-restory-green rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Authentic Pre-Owned:</strong> Devices come directly from users, not factory refurbished
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-restory-green/5 to-restory-green/10 rounded-xl p-8 text-center">
              <div className="mb-6">
                <div className="text-4xl font-bold text-restory-green mb-2">5000+</div>
                <p className="text-muted-foreground">Happy Customers</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-2xl font-bold text-foreground mb-1">98%</div>
                  <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground mb-1">12mo</div>
                  <p className="text-sm text-muted-foreground">Max Warranty</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;