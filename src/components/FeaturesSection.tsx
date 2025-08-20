import ScrollAnimatedFeatures from "./ScrollAnimatedFeatures";

const FeaturesSection = () => {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: 'var(--gradient-elegant)' }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="font-bold text-foreground mb-8">
            Why Choose <span className="text-restory-green text-shimmer">ReStory</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Premium quality, warranty protection, and unbeatable value on every Apple device
          </p>
        </div>
        
        <ScrollAnimatedFeatures />
      </div>
    </section>
  );
};

export default FeaturesSection;